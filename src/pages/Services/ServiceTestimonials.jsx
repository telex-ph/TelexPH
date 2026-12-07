import { useState, useRef, useEffect } from "react";
import Image from "@/shared/Image";
import "./ServiceTestimonials.css";

// Add `company` to show the red tag on the photo.
// No `photo` = default Telex image.
const testimonials = [
  {
    name: "Cornelia",
    role: "Services Manager",
    quote: "From day one of our project, your dedication, teamwork, and positive spirit have made all the difference. The way you support applicants and keep things running smoothly shows just how much heart you put into your work — and we truly appreciate it. As we celebrate this milestone, we hope you feel proud of everything you’ve accomplished. This partnership has been a game-changer."
  },
  {
    name: "Ramsey",
    role: "GSS Program Consultant",
    quote: "I wanted to take a moment to celebrate a milestone with all of you. It’s been one year since we launched our support service, and the success we’ve seen is the result of your dedication. You’ve handled requests, solved issues, and supported applicants through stressful times. Your professionalism and positive spirit truly make the difference."
  },
  {
    name: "Jessica Tang",
    role: "Customer Service Supervisor - SpeedX",
    company: "SpeedX",
    photo: "/images/testimonial-proactive.png",
    quote: "That is something it’s very surprising and it’s in a good way again… and that is the right way to reward the agents… to inspire the agents to work harder here."
  }
];

const total = testimonials.length;
const pad = (n) => String(n).padStart(2, "0");
const DEFAULT_PHOTO = "/images/testimonial-default.webp";
// Same `sizes` on the main and flying photo so both use one downloaded file
const PHOTO_SIZES = "(max-width: 860px) 100vw, 480px";

function Icon({ d, stroke, size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" aria-hidden="true">
      <path d={d} />
    </svg>;
}

function ServiceTestimonials() {
  const [idx, setIdx] = useState(0);
  // The thumbnail photo that flies up into the main frame: { i, x, y, w, h, moving }
  const [fly, setFly] = useState(null);
  const wrapRef = useRef(null);
  const mainRef = useRef(null);
  const thumbRefs = useRef([]);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const rect = (el) => {
    const r = el.getBoundingClientRect();
    const c = wrapRef.current.getBoundingClientRect();
    return { x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height };
  };

  const goTo = (i) => {
    if (fly || i === idx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIdx(i);
      return;
    }
    const from = rect(thumbRefs.current[i]);
    const to = rect(mainRef.current);
    setFly({ i, ...from, moving: false });
    // f && ...: in a background tab the timeout can run before these frames do
    requestAnimationFrame(() => requestAnimationFrame(() => setFly((f) => f && { i, ...to, moving: true })));
    timer.current = setTimeout(() => {
      setIdx(i);
      setFly(null);
    }, 680);
  };

  const next = () => goTo((idx + 1) % total);
  const active = testimonials[idx];
  const words = `“${active.quote}”`.split(/\s+/);
  const leaving = !!fly;
  const tail = 140 + Math.min(words.length * 16, 720);

  return <section id="service-testimonials" aria-label="Client Testimonials Section" className="tsp">
      <div ref={wrapRef} className="tsp-wrap">
        {fly && <div
    className={`tsp-ph tsp-fly ${fly.moving ? "tsp-moving" : ""}`}
    aria-hidden="true"
    style={{ left: fly.x, top: fly.y, width: fly.w, height: fly.h }}
  >
            <Image src={testimonials[fly.i].photo || DEFAULT_PHOTO} alt="" fill sizes={PHOTO_SIZES} loading="eager" />
          </div>}

        <div className="tsp-hdr">
          <div className="tsp-intro">
            <div className="tsp-eyebrow">— WHAT THEY SAY</div>
            <h2>What Our Clients <span>Say</span></h2>
            <p>Hear directly from the partners who have scaled their operations with our dedicated BPO teams.</p>
          </div>
          <div className="tsp-nav">
            <div className="tsp-count"><span>{pad(idx + 1)}</span> / {pad(total)}</div>
            <button type="button" className="tsp-prev" aria-label="Previous testimonial" onClick={() => goTo((idx - 1 + total) % total)}>
              <Icon d="M15 18l-6-6 6-6" stroke="#282828" />
            </button>
            <button type="button" className="tsp-next" aria-label="Next testimonial" onClick={next}>
              <Icon d="M9 18l6-6-6-6" stroke="#FFFFFF" />
            </button>
          </div>
        </div>

        <div className="tsp-spot">
          <div className="tsp-frame">
            <div ref={mainRef} className="tsp-ph tsp-photo">
              <Image src={active.photo || DEFAULT_PHOTO} alt={active.photo ? `${active.name}, ${active.role}` : ""} fill sizes={PHOTO_SIZES} decoding="sync" />
              {active.company && <div className="tsp-company">{active.company}</div>}
            </div>
          </div>

          <div className="tsp-stage">
            {
    /* key restarts the entrance animations for each client */
  }
            <div key={idx} className={`tsp-story ${leaving ? "tsp-out" : "tsp-in"}`} aria-live="polite">
              <div className="tsp-no">
                <span className="tsp-wd"><span>STORY Nº</span></span>
                <span className="tsp-wd tsp-odo"><span style={{ animationDelay: "60ms" }}>{pad(idx + 1)}</span></span>
                <span className="tsp-rule" />
              </div>
              <blockquote>
                <span className="sr-only">{active.quote}</span>
                {words.map((word, k) => <span key={k} className="tsp-wd" aria-hidden="true">
                    <span style={{ animationDelay: `${leaving ? Math.min(k * 5, 160) : 140 + Math.min(k * 16, 720)}ms` }}>{word}</span>
                  </span>)}
              </blockquote>
              <div className="tsp-by">
                <div className="tsp-bar" style={{ animationDelay: `${leaving ? 0 : tail + 80}ms` }} />
                <div>
                  <span className="tsp-wd"><span className="tsp-name" style={{ animationDelay: `${leaving ? 0 : tail + 80}ms` }}>{active.name}</span></span>
                  <span className="tsp-wd"><span className="tsp-role" style={{ animationDelay: `${leaving ? 40 : tail + 180}ms` }}>{active.role}</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="tsp-strip">
          {testimonials.map((t, i) => <button
    key={t.name}
    type="button"
    className={`tsp-thumb ${i === idx ? "tsp-active" : ""}`}
    aria-label={`Show testimonial from ${t.name}`}
    aria-current={i === idx}
    onClick={() => goTo(i)}
    style={fly?.i === i ? { opacity: 0.3 } : void 0}
  >
              <div className="tsp-track">
                {i === idx && !fly && <div className="tsp-prog" onAnimationEnd={next} />}
              </div>
              <div className="tsp-card">
                <div ref={(el) => {
    thumbRefs.current[i] = el;
  }} className="tsp-ph tsp-avatar">
                  <Image src={t.photo || DEFAULT_PHOTO} alt="" fill sizes="76px" style={t.photo && { objectPosition: "top" }} />
                </div>
                <div className="tsp-meta">
                  <span className="tsp-num">{pad(i + 1)}</span>
                  <span className="tsp-tname">{t.name}</span>
                  <span className="tsp-trole">{t.role}</span>
                </div>
                <Icon d="M7 17L17 7M9 7h8v8" size={20} stroke={i === idx ? "#A10000" : "#9A9A9A"} />
              </div>
            </button>)}
        </div>
      </div>
    </section>;
}
export {
  ServiceTestimonials as default
};
