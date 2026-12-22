
import { useState, useEffect, useCallback } from "react";
import FooterBrand from "./FooterBrand";
import FooterLinks from "./FooterLinks";
import FooterSubscribe from "./FooterSubscribe";
import FooterBottom from "./FooterBottom";
import FooterCTA from "./FooterCTA";
import ChatbaseWidget from "@/components/Chatbot/ChatbaseWidget";
const DEFAULT_MAX_WIDTH_CLASS = "w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8";
const SCROLL_THRESHOLD = 300;
const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  // Runs on every scroll event: only set state when the flag actually flips,
  // otherwise the whole footer re-renders on each frame.
  const handleScroll = useCallback(() => {
    const next = window.scrollY > SCROLL_THRESHOLD;
    setIsVisible((prev) => (prev === next ? prev : next));
  }, []);
  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);
  return <footer className="relative text-white mt-16 sm:mt-20">
      <div className="relative z-20 bg-[linear-gradient(to_bottom,transparent_50%,#282828_50%)]">
        <div className={DEFAULT_MAX_WIDTH_CLASS}>
          <FooterCTA />
        </div>
      </div>
      <div className="bg-[#282828]">

      {
    /* Scroll to Top Button */
  }
      {isVisible && <button
    onClick={scrollToTop}
    aria-label="Scroll to top"
    className="fixed bottom-6 right-6 p-3 bg-[#a10000] hover:bg-[#8a0000] rounded-full shadow-lg transition-all duration-300 z-50 focus:outline-none focus:ring-2 focus:ring-[#a10000] focus:ring-offset-2 focus:ring-offset-[#282828] hover:scale-110"
  >
          {
    /* Arrow Up Icon */
  }
          <svg
    className="w-6 h-6 text-white"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
            <path
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    d="M5 10l7-7m0 0l7 7m-7-7v18"
  />
          </svg>
        </button>}

      {
    /* Main Footer Content Grid */
  }
      <div
    className={`${DEFAULT_MAX_WIDTH_CLASS} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.5fr] gap-8 sm:gap-10 md:gap-12 pt-10 pb-10 sm:pt-10 sm:pb-14 md:pt-12 md:pb-20 relative z-10`}
  >
  
        {
    /* ✅ Chatbase Chatbot Integration */
  }
      <ChatbaseWidget />
      
        {
    /* Brand column */
  }
        <FooterBrand />

        {
    /* Link columns */
  }
        <FooterLinks />

        {
    /* Subscribe */
  }
        <div className="sm:col-span-2 lg:col-span-1">
          <FooterSubscribe />
        </div>
      </div>

      {
    /* Bottom Bar */
  }
      <FooterBottom />
      </div>
    </footer>;
};
var stdin_default = Footer;
export {
  stdin_default as default
};
