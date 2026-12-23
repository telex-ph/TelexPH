import { motion, useReducedMotion } from "framer-motion";
import { Bot, Filter, LayoutTemplate, Workflow, Boxes, Tag, ClipboardList, CalendarCheck, Code2, PenTool, Users, ShieldCheck, Cog, TrendingUp, UserCog } from "lucide-react";
import { COLORS, FONTS } from "@/constant/styles";
import Robot, { useRobot } from "../Robot";
import { localImage } from "@/shared/Image";

/* "What We Offer" section, content taken from the company presentation slide. */
const RED = COLORS.primary;
const display = { fontFamily: "var(--font-barlow-condensed), 'Barlow Condensed', sans-serif" };
const GRID = "repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 56px),repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 56px)";

const SERVICES = [
  { Icon: Bot, title: "AI Builder", text: "Custom AI solutions and automations tailored to your business needs." },
  { Icon: Filter, title: "Funnel Builder", text: "High-converting funnels that turn visitors into customers." },
  { Icon: LayoutTemplate, title: "Website Builder", text: "Modern, responsive websites built to represent your brand and drive results." },
  { Icon: Workflow, title: "Automation", text: "Streamline workflows, save time, and scale with powerful automation." },
  { Icon: Boxes, title: "Internal Systems", text: "We build custom internal systems that improve efficiency and productivity." },
];

const MORE = [
  { Icon: Tag, title: "White / Gray Label", text: "Rebrand and resell as your own." },
  { Icon: ClipboardList, title: "Surveys", text: "Create smart surveys and collect real insights." },
  { Icon: CalendarCheck, title: "Booking", text: "Simplify scheduling and appointment management." },
  { Icon: Code2, title: "Web Dev", text: "Custom web development that performs." },
  { Icon: PenTool, title: "Design", text: "Eye-catching designs that communicate your brand." },
  { Icon: Users, title: "CRM", text: "Manage leads, clients, and relationships in one place." },
];

const PILLARS = [
  { Icon: ShieldCheck, title: "Smarter Systems.", text: "Built to work for you." },
  { Icon: Cog, title: "Better Automation.", text: "Save time and scale faster." },
  { Icon: TrendingUp, title: "Stronger Businesses.", text: "Drive growth with confidence." },
];

/* Assistant icons */
const ASSISTANT_ICONS = [Workflow, Filter, Code2, Users];

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.55, delay },
});

const Label = ({ children }) => (
  <p className="mb-4 inline-block rounded-sm px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white" style={{ background: RED, fontFamily: FONTS.openSans }}>{children}</p>
);

const WhatWeOffer = () => {
  const reduce = useReducedMotion();
  const robot = useRobot();
  return (
    <div className="relative overflow-hidden pb-14 pt-14 lg:pb-24 lg:pt-24">
      <div className="absolute inset-0 h-full w-full bg-cover bg-center" style={{ backgroundImage: `url('${localImage("/images/choosebg.webp", 1280)}')` }} />
      <div className="absolute inset-0 bg-white/90" />
      <div aria-hidden className="absolute -left-32 top-24 h-[26rem] w-[26rem] rounded-full opacity-[0.12] blur-3xl" style={{ background: RED }} />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* heading + assistant */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          <motion.div {...rise()}>
            <p className="font-open-sans-bold flex items-center gap-3 uppercase text-sm tracking-widest text-[#a10000]">
              <span aria-hidden className="h-px w-6 bg-[#a10000]" />What We Offer
            </p>
            <h2 className="font-poppins-black mt-2 text-4xl leading-tight tracking-tight text-gray-900 md:text-5xl">
              We Are<br /><span style={{ color: RED }}>AI-Assisted.</span>
            </h2>
            <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-[#c40000] to-[#6f0000]" />
            <p className="mt-5 max-w-xl text-xs leading-relaxed text-gray-500 md:text-sm" style={{ fontFamily: FONTS.rubik }}>
              We combine human expertise with intelligent automation to build smart systems that drive your business forward.
            </p>
            <div className="mt-6 inline-flex items-center gap-4 rounded-xl bg-[#1c1c1c] px-5 py-4 text-white shadow-xl shadow-black/20">
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10">
                {!reduce && <span aria-hidden className="absolute inset-0 animate-ping rounded-full border-2 [animation-duration:2s]" style={{ borderColor: RED }} />}
                <UserCog className="relative h-6 w-6" strokeWidth={1.6} />
              </span>
              <p className="text-sm md:text-base" style={{ fontFamily: FONTS.rubik }}>We have a <strong style={{ color: "#e25555" }}>GoHighLevel Admin</strong> managing and optimizing your systems.</p>
            </div>
            <p className="mt-7 max-w-2xl rounded-2xl border-l-4 bg-white/85 p-5 text-[15px] leading-relaxed text-gray-700 shadow-sm md:p-6 md:text-base" style={{ borderColor: RED, fontFamily: FONTS.rubik }}>
              From customer support to technical assistance, we provide AI-assisted solutions and smart business systems that help streamline operations, improve customer experience, and drive your business forward through automation, CRM, web development, funnels, and scalable digital solutions.
            </p>
          </motion.div>

          <motion.div {...rise(0.1)} className="relative mx-auto w-full max-w-[460px]">
            <div aria-hidden className="absolute inset-6 rounded-full opacity-30 blur-3xl" style={{ background: RED }} />
            <div className="relative overflow-hidden rounded-[2rem] px-6 pb-6 pt-14 shadow-2xl shadow-black/25" style={{ background: "linear-gradient(135deg,#1a1a1a 0%,#282828 55%,#4d0a0a 100%)" }}>
              <div aria-hidden className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: GRID }} />
              <div ref={robot.ref} {...robot.handlers} className="relative mx-auto max-w-[330px] cursor-pointer"><Robot robot={robot} className="aspect-[9/11] w-full" /></div>
              <div className="relative mt-2 flex justify-center gap-3">
                {ASSISTANT_ICONS.map((Icon, i) => (
                  <span key={i} className="flex h-10 w-10 items-center justify-center rounded-2xl text-white shadow-lg shadow-black/30 sm:h-12 sm:w-12" style={{ background: RED }}>
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* AI-powered services */}
        <div className="mt-16">
          <motion.div {...rise()}><Label>Our AI + Human Services</Label></motion.div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES.map(({ Icon, title, text }, i) => (
              <motion.div key={title} {...rise(i * 0.07)}
                className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-md">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: RED }} />
                <span aria-hidden className="pointer-events-none absolute -right-2 -top-4 select-none text-8xl font-bold leading-none text-black/[0.05]" style={display}>{String(i + 1).padStart(2, "0")}</span>
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg shadow-[#a10000]/30" style={{ background: RED }}><Icon className="h-7 w-7" strokeWidth={1.6} /></span>
                <h3 className="relative mt-5 text-sm font-black uppercase tracking-wide text-[#282828]" style={{ fontFamily: FONTS.poppins }}>{title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-gray-600" style={{ fontFamily: FONTS.rubik }}>{text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* more solutions */}
        <div className="mt-12">
          <motion.div {...rise()}><Label>More Solutions We Provide</Label></motion.div>
          <motion.div {...rise(0.05)} className="relative overflow-hidden rounded-3xl bg-[#1c1c1c] p-4 text-white shadow-2xl shadow-black/20 md:p-6">
            <div aria-hidden className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: GRID }} />
            <div aria-hidden className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full opacity-40 blur-3xl" style={{ background: RED }} />
            <div className="relative grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {MORE.map(({ Icon, title, text }) => (
                <div key={title} className="group flex items-start gap-3 rounded-2xl p-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: RED }}><Icon className="h-5 w-5" strokeWidth={1.7} /></span>
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-wide" style={{ fontFamily: FONTS.poppins }}>{title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-gray-300" style={{ fontFamily: FONTS.rubik }}>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* pillars */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {PILLARS.map(({ Icon, title, text }, i) => (
            <motion.div key={title} {...rise(i * 0.08)} className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white/95 px-6 py-5 shadow-md">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#fce5e5]">
                <Icon className="h-7 w-7" style={{ color: RED }} strokeWidth={1.6} />
              </span>
              <p style={{ fontFamily: FONTS.rubik }}>
                <span className="block text-lg font-bold text-[#282828]">{title}</span>
                <span className="block text-sm text-gray-600">{text}</span>
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatWeOffer;
