
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, Clock } from "lucide-react";
import Nav from "@/components/Home/Navbar/Nav";
import MobileNav from "@/components/Home/Navbar/MobileNav";
import Footer from "@/components/Footer/Footer";
import { Poppins } from "next/font/google";
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins"
});
const STEPS = [
  { title: "Personal details", text: "Your name, contact details, address and date of birth." },
  { title: "Skills and availability", text: "The services you offer, your experience, working hours and expected rate." },
  { title: "Resume or CV", text: "One PDF, DOC or DOCX file, up to 10 MB. A cover letter is optional." },
  { title: "Review and submit", text: "Check your answers, send them, and keep your reference code." }
];
function ApplyPage() {
  const [showNav, setShowNav] = useState(false);
  return <div className={`${poppins.variable} font-sans bg-white min-h-screen pb-24`}>
      {
    /* NAVIGATION */
  }
      <Nav openNav={() => setShowNav(true)} />
      <MobileNav showNav={showNav} closeNav={() => setShowNav(false)} />

      {
    /* HEADER SECTION */
  }
      <div className="bg-[#262626] pt-32 pb-32 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#800000]/10 rounded-full -mr-32 -mt-32" />
        
        <Link
    href="/careers"
    className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors text-sm font-bold relative z-10"
  >
          <ChevronLeft size={16} />
          BACK TO CAREERS
        </Link>
        
        <h1 className="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 relative z-10">
          APPLY TO TELEXPH
        </h1>
        <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto font-medium relative z-10">
          Complete our online application to join our team. Here is what you need.
        </p>
      </div>

      {
    /* APPLICATION STEPS */
  }
      <div className="max-w-4xl mx-auto px-6 -mt-20 relative z-20">
        <div className="bg-white rounded-[40px] shadow-[0_40px_80px_rgba(0,0,0,0.12)] p-8 md:p-16 border border-gray-100">
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {STEPS.map(({ title, text }, i) => <li key={title} className="flex gap-4">
                <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#800000] text-sm font-extrabold text-white">{i + 1}</span>
                <div>
                  <h2 className="text-[16px] font-extrabold text-gray-800">{title}</h2>
                  <p className="mt-1 text-[14px] leading-relaxed text-gray-600">{text}</p>
                </div>
              </li>)}
          </ol>

          <div className="mt-12 flex flex-col items-center gap-4">
            <Link
    href="/VirtualAssistant/VAforms"
    className="inline-flex items-center gap-3 bg-[#800000] text-white px-6 sm:px-16 py-5 rounded-2xl shadow-xl hover:bg-[#a10000] transition-colors duration-300"
  >
              <span className="text-sm sm:text-[15px] font-extrabold uppercase tracking-[0.1em]">Start Application</span>
              <ArrowRight size={18} aria-hidden />
            </Link>
            <p className="flex items-center gap-2 text-[13px] text-gray-500">
              <Clock size={14} aria-hidden /> Takes about 5 to 10 minutes
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>;
}
export {
  ApplyPage as default
};
