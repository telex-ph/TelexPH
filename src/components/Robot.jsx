import { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useSpring, useTransform } from "framer-motion";

/* The robot is a set of image cutouts (public/images/robot) that rotate around their joints. The face is drawn in SVG
   so expressions can morph. All coordinates are in "stage units": the pixels of the original 1024px artwork. */
const STAGE = { x: 211.5, y: 205, w: 600, h: 733.33 };
const PARTS = { // [x, y, width, height]
  head: [305, 212, 414, 285],
  body: [376, 485, 271, 318],
  "arm-left": [289, 525, 113, 251],
  "arm-right": [621, 525, 113, 251],
  "wave-upper": [293.6, 518.7, 108.6, 88.1],
  "wave-fore": [225.3, 395.6, 114.5, 163.9],
  "up-left": [250.8, 449.9, 145, 160.2],
  "up-right": [619.6, 442.8, 158.1, 160.2],
  crossed: [348.6, 485.3, 325.7, 319.2],
};
const JOINTS = {
  hips: [511.5, 800],
  neck: [511.5, 500],
  shoulderL: [386, 566],
  shoulderR: [637, 566],
  elbow: [315, 542],
};
const pct = (v, total) => `${(v / total) * 100}%`;

/* Eyes and mouths. Every path uses the same commands (M C C Z), so any shape can morph into any other. */
const EYES = {
  open: "M -27 0 C -27 -36 27 -36 27 0 C 27 36 -27 36 -27 0 Z",
  wide: "M -25 0 C -25 -44 25 -44 25 0 C 25 44 -25 44 -25 0 Z",
  closed: "M -26 2 C -14 15 14 15 26 2 C 14 21 -14 21 -26 2 Z",
  happy: "M -27 9 C -24 -28 24 -28 27 9 C 14 -5 -14 -5 -27 9 Z",
  tired: "M -26 4 C -10 6 10 6 26 4 C 14 13 -14 13 -26 4 Z",
  angry: "M -27 -12 C -10 -6 10 2 27 10 C 22 35 -25 35 -27 -12 Z", // left eye; mirrored for the right one
};
const MOUTHS = {
  smile: "M -24 -6 C -13 7 13 7 24 -6 C 13 8 -13 8 -24 -6 Z",
  grin: "M -25 -8 C -13 -6 13 -6 25 -8 C 24 26 -24 26 -25 -8 Z",
  gasp: "M -15 4 C -15 -20 15 -20 15 4 C 13 11 -13 11 -15 4 Z",
  wobble: "M -26 6 C -10 -14 8 10 26 -8 C 12 18 -8 -2 -26 6 Z",
  flat: "M -22 0 C -10 0 10 0 22 0 C 10 1 -10 1 -22 0 Z",
  frown: "M -22 7 C -12 -9 12 -9 22 7 C 12 -8 -12 -8 -22 7 Z",
};

/* Every pose lists every value, so the previous pose never leaves anything behind. Figure and head x/y are percentages
   of the robot's size, so it moves the same at any size. */
const pose = (o) => ({ arms: "down", figure: {}, head: {}, eyes: "open", mouth: "smile", brow: null, squint: false, ...o });
const POSES = {
  idle: pose({}),
  wave: pose({ arms: "wave", figure: { rotate: 2 }, head: { rotate: 4 }, eyes: "happy", mouth: "grin" }),
  startled: pose({ arms: "up", figure: { y: -6.4 }, head: { rotate: -3, y: -0.9 }, eyes: "wide", mouth: "gasp" }),
  flinch: pose({ arms: "up", figure: { rotate: -6, x: [0, -2.2, 2.2, -1.7, 1.7, 0] }, head: { rotate: -5 }, mouth: "wobble", squint: true }),
  dazed: pose({ figure: { rotate: 2 }, head: { rotate: 5, y: 0.9 }, eyes: "tired", mouth: "wobble", brow: "worried" }),
  mad: pose({ figure: { rotate: 4, y: -1.8 }, head: { rotate: 3 }, eyes: "angry", mouth: "flat", brow: "angry" }),
  crossed: pose({ arms: "crossed", figure: { y: [0, -2.3, 0, -1.4, 0] }, head: { y: 0.9 }, eyes: "angry", mouth: "frown", brow: "angry" }),
};

/* What each interaction plays: [pose, milliseconds], then back to idle. */
const ACTIONS = {
  wave: [["wave", 3000]],
  startled: [["startled", 550], ["flinch", 800], ["dazed", 800]],
  angry: [["mad", 600], ["crossed", 2600], ["dazed", 500]],
};
const ANGRY_CLICKS = 3;
const ANGRY_WINDOW_MS = 1500;
const NEAR_PX = 340;
const MOVE = { type: "spring", stiffness: 170, damping: 16 };
const FACE = { duration: 0.12, ease: "easeOut" };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const percent = (v) => (Array.isArray(v) ? v.map(percent) : `${v}%`);
const target = ({ x = 0, y = 0, rotate = 0 }) => ({ x: percent(x), y: percent(y), rotate });
// keyframe lists cannot use a spring, so they get a plain tween
const move = ({ x, y }) => ({ ...MOVE, ...(Array.isArray(x) && { x: { duration: 0.5 } }), ...(Array.isArray(y) && { y: { duration: 1.6 } }) });

const Part = ({ name }) => {
  const [x, y, w, h] = PARTS[name];
  return <img src={`/images/robot/${name}.webp`} alt="" draggable={false} decoding="async" className="absolute max-w-none"
    style={{ left: pct(x - STAGE.x, STAGE.w), top: pct(y - STAGE.y, STAGE.h), width: pct(w, STAGE.w), height: pct(h, STAGE.h) }} />;
};

/* A stage-sized layer that turns around one joint, so layers can be nested without converting coordinates. */
const Joint = ({ at, style, children, ...rest }) => (
  <motion.div className="absolute inset-0" style={{ ...style, transformOrigin: `${pct(at[0] - STAGE.x, STAGE.w)} ${pct(at[1] - STAGE.y, STAGE.h)}` }} {...rest}>
    {children}
  </motion.div>
);

/* Arm cutouts swap while they swing: the outgoing arm turns towards the new position as the incoming one arrives. */
const armSwap = (shown, away) => ({
  initial: false,
  animate: { rotate: shown ? 0 : away, opacity: shown ? 1 : 0 },
  transition: { rotate: MOVE, opacity: { duration: 0.1, delay: 0.05 } },
});

const Eye = ({ x, flip, p, closed, glow, fill }) => (
  <g transform={`translate(${x} 361) scale(${flip ? -1 : 1} 1)`} strokeLinecap="round" strokeLinejoin="round">
    <circle r="50" fill={`url(#${glow})`} />
    <motion.g initial={false} animate={{ opacity: p.squint ? 0 : 1 }} transition={FACE}>
      <motion.path initial={false} animate={{ d: EYES[closed ? "closed" : p.eyes] }} transition={FACE} fill={`url(#${fill})`} stroke="#ff5156" strokeWidth="3" />
    </motion.g>
    <motion.path d="M -20 -18 L 20 0 L -20 18" fill="none" stroke="#ff5a5e" strokeWidth="9" initial={false} animate={{ opacity: p.squint ? 1 : 0 }} transition={FACE} />
    <motion.path d="M -26 -28 L 22 -12" fill="none" stroke="#ff5a5e" strokeWidth="6" initial={false} animate={{ opacity: p.brow === "angry" ? 1 : 0 }} transition={FACE} />
    <motion.path d="M -24 -18 Q 4 -22 20 -36" fill="none" stroke="#ff5a5e" strokeWidth="6" initial={false} animate={{ opacity: p.brow === "worried" ? 1 : 0 }} transition={FACE} />
  </g>
);

/* Behaviour. Spread `handlers` and `ref` on the element that reacts to the visitor and pass the result to <Robot>.
   The robot waves once when it is ready and first on screen; nothing runs while it is off screen. */
export const useRobot = (ready = true) => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const timer = useRef(0);
  const clicks = useRef([]);
  const greeted = useRef(false);
  const inView = useInView(ref, { amount: 0.3 });
  const [current, setCurrent] = useState("idle");
  const [blink, setBlink] = useState(false);
  const gazeX = useSpring(0, { stiffness: 140, damping: 20 });
  const gazeY = useSpring(0, { stiffness: 140, damping: 20 });

  const play = useCallback((action) => {
    clearTimeout(timer.current);
    const steps = [...ACTIONS[action]];
    const next = () => {
      const step = steps.shift();
      setCurrent(step ? step[0] : "idle");
      if (step) timer.current = setTimeout(next, step[1]);
    };
    next();
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  // wave hello
  useEffect(() => {
    if (reduce || !ready || !inView || greeted.current) return;
    greeted.current = true;
    play("wave");
  }, [reduce, ready, inView, play]);

  // blink every few seconds while idle
  useEffect(() => {
    if (reduce || !inView || current !== "idle") return undefined;
    let id;
    const wait = () => { id = setTimeout(() => { setBlink(true); id = setTimeout(() => { setBlink(false); wait(); }, 190); }, 2200 + Math.random() * 2800); };
    wait();
    return () => { clearTimeout(id); setBlink(false); };
  }, [reduce, inView, current]);

  // follow the cursor with the eyes when it comes close
  useEffect(() => {
    if (reduce || !inView) return undefined;
    let raf = 0;
    const onMove = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = ref.current?.getBoundingClientRect();
        if (!r?.width) return;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height * 0.3);
        const near = Math.hypot(dx, dy) < NEAR_PX;
        gazeX.set(near ? clamp(dx / 12, -14, 14) : 0);
        gazeY.set(near ? clamp(dy / 16, -9, 9) : 0);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, [reduce, inView, gazeX, gazeY]);

  const angry = current === "mad" || current === "crossed";
  const onClick = (e) => {
    if (reduce || !ready || angry) return;
    clicks.current = [...clicks.current.filter((t) => e.timeStamp - t < ANGRY_WINDOW_MS), e.timeStamp];
    if (clicks.current.length < ANGRY_CLICKS) return play("startled");
    clicks.current = [];
    play("angry");
  };

  const onPointerEnter = (e) => { if (e.pointerType === "mouse" && !reduce && ready && current === "idle") play("wave"); };

  return { ref, current, blink, gazeX, gazeY, handlers: { onClick, onPointerEnter } };
};

/* The drawing. Give it a size with a 9:11 aspect ratio through `className`. */
const Robot = ({ robot, className }) => {
  const { current, blink, gazeX, gazeY } = robot;
  const headTurn = useTransform(gazeX, [-14, 14], [-3, 3]);
  // more than one robot can be on the page, so SVG ids must be unique per instance
  const u = "rb" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const p = POSES[current];
  const figure = target(p.figure);
  const eye = { p, closed: blink && current === "idle", glow: `${u}-glow`, fill: `${u}-eye` };
  const crossed = p.arms === "crossed";

  return (
    <div className={`relative select-none ${className}`} role="img" aria-label="TelexPH assistant robot">
      {/* red glow on the ground: shrinks and dims as the robot floats up */}
      <div className="animate-robot-glow absolute left-[12%] bottom-[1%] h-[11%] w-[76%]"
        style={{ background: "radial-gradient(closest-side, rgba(255,70,75,.75), rgba(255,50,55,.3) 55%, transparent)" }} />

      <div className="animate-robot-float absolute inset-0">
        <Joint at={JOINTS.hips} initial={false} animate={figure} transition={move(figure)}>
          <Joint at={JOINTS.shoulderL} {...armSwap(p.arms === "down", crossed ? -20 : 70)}><Part name="arm-left" /></Joint>
          <Joint at={JOINTS.shoulderR} {...armSwap(p.arms === "down" || p.arms === "wave", crossed ? 20 : -70)}><Part name="arm-right" /></Joint>
          <Joint at={JOINTS.shoulderL} {...armSwap(p.arms === "wave", -60)}>
            <Part name="wave-upper" />
            <Joint at={JOINTS.elbow} initial={false} animate={{ rotate: p.arms === "wave" ? [0, -14, 12, -14, 12, -14, 0] : 0 }} transition={{ duration: p.arms === "wave" ? 2.6 : 0.2, delay: p.arms === "wave" ? 0.25 : 0, ease: "easeInOut" }}>
              <Part name="wave-fore" />
            </Joint>
          </Joint>
          <Joint at={JOINTS.shoulderL} {...armSwap(p.arms === "up", -60)}><Part name="up-left" /></Joint>
          <Joint at={JOINTS.shoulderR} {...armSwap(p.arms === "up", 60)}><Part name="up-right" /></Joint>

          <motion.div className="absolute inset-0" initial={false} animate={{ opacity: crossed ? 0 : 1 }} transition={{ duration: 0.05, delay: crossed ? 0.2 : 0 }}><Part name="body" /></motion.div>
          <motion.div className="absolute inset-0" initial={false} animate={{ opacity: crossed ? 1 : 0 }} transition={{ duration: 0.16 }}><Part name="crossed" /></motion.div>

          <Joint at={JOINTS.neck} initial={false} animate={target(p.head)} transition={MOVE}>
            <Joint at={JOINTS.neck} style={{ rotate: headTurn }}>
              <Part name="head" />
              <svg viewBox={`${STAGE.x} ${STAGE.y} ${STAGE.w} ${STAGE.h}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
                <defs>
                  <radialGradient id={`${u}-glow`}><stop offset="0.35" stopColor="#ff3b40" stopOpacity=".4" /><stop offset="1" stopColor="#ff3b40" stopOpacity="0" /></radialGradient>
                  <radialGradient id={`${u}-eye`}><stop offset="0" stopColor="#ff8583" /><stop offset="1" stopColor="#ff4f54" /></radialGradient>
                </defs>
                <motion.g style={{ x: gazeX, y: gazeY }}>
                  <Eye x={439} {...eye} />
                  <Eye x={585} flip {...eye} />
                  <g transform="translate(512 411)">
                    <motion.path initial={false} animate={{ d: MOUTHS[p.mouth] }} transition={FACE} fill="#ff5a5e" stroke="#ff5a5e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </motion.g>
              </svg>
            </Joint>
          </Joint>
        </Joint>
      </div>
    </div>
  );
};

export default Robot;
