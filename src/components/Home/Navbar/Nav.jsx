
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import TopBar from "./TopBar";
import { navLinks } from "@/constant/constant";
import { SERVICE_PAGES } from "@/data/service-pages";
import { Poppins, Open_Sans } from "next/font/google";
import { HiBars3BottomRight, HiChevronDown, HiChevronRight } from "react-icons/hi2";
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-poppins",
  display: "swap"
});
const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-open-sans",
  display: "swap"
});
const Nav = ({ openNav }) => {
  const [navBg, setNavBg] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [activeServicesTab, setActiveServicesTab] = useState("offer");
  const [activeAboutTab, setActiveAboutTab] = useState("company");
  const [activeResourcesTab, setActiveResourcesTab] = useState("learning");
  const [activeCareersTab, setActiveCareersTab] = useState("va-overview");
  const router = useRouter();
  const pathname = usePathname();
  const handleMouseEnter = (id) => setOpenDropdownId(id);
  const handleMouseLeave = () => setOpenDropdownId(null);
  const handleScrollClick = (e, url) => {
    if (url.includes("#")) {
      const [path, hash] = url.split("#");
      if (pathname === path || path === "" && pathname === "/") {
        e.preventDefault();
        scrollToSection(`#${hash}`);
      }
    }
  };
  const scrollToSection = (hash) => {
    const element = document.querySelector(hash);
    if (element) {
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };
  useEffect(() => {
    // Fires on every scroll event, so keep it cheap: only touch state when the
    // boolean actually flips, otherwise React re-renders the whole nav (and its
    // mega-menus) on each frame. `passive` also lets the browser scroll without
    // waiting on this handler.
    const handleScroll = () => {
      const next = window.scrollY > 50;
      setNavBg((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const servicesMegaData = [
    {
      id: "offer",
      label: "What We Offer",
      items: [
        { label: "Our Services", url: "/services#our-services" },
        { label: "Contact Us", url: "/services#contact" },
        { label: "Our Works", url: "/services#our-works" },
        { label: "Testimonials", url: "/services#testimonials" }
      ]
    },
    {
      id: "specialized",
      label: "Specialized Services",
      items: SERVICE_PAGES.map((p) => ({ label: p.h1, url: p.path }))
    },
    {
      id: "logistics",
      label: "Logistics",
      url: "/logistics",
      items: [
        { label: "Logistics Overview", url: "/logistics" },
        { label: "Support Scope", url: "/logistics#support" },
        { label: "Management", url: "/logistics#management" },
        { label: "Testimonials", url: "/logistics#testimonials" },
        { label: "FAQs", url: "/logistics#faqs" },
        { label: "Get Started", url: "/logistics#start" }
      ]
    }
  ];
  const aboutMegaData = [
    {
      id: "company",
      label: "Company",
      items: [
        { label: "Company Overview", url: "/about#overview" },
        { label: "MTP & Core Values", url: "/about#mtp" },
        { label: "Why Choose Us", url: "/about#choose-us" },
        { label: "Our Team", url: "/about#our-team" }
      ]
    },
    {
      id: "platforms",
      label: "Expertise",
      items: [
        { label: "Platforms", url: "/platform?tab=platforms" },
        { label: "Tools", url: "/platform?tab=tools" },
        { label: "Industries", url: "/platform?tab=industries" }
      ]
    },
    {
      id: "hardware",
      label: "Hardware & Infrastructure",
      items: [
        { label: "Power & Business Continuity", url: "/about/hardware-infrastructure#power-backup" },
        { label: "Workstations", url: "/about/hardware-infrastructure#workstations" },
        { label: "Internet Redundancy", url: "/about/hardware-infrastructure#internet-redundancy" }
      ]
    },
    {
      id: "compliance",
      label: "Compliance & Security",
      items: [
        { label: "Compliance", url: "/about/compliance-security#compliance" },
        { label: "Security", url: "/about/compliance-security#security" }
      ]
    },
    {
      id: "operations",
      label: "Operations",
      items: [
        { label: "Our Workforce", url: "/about/operations#seating-headcount" },
        { label: "Operations & Service Capability", url: "/about/operations#operations-service-capability" },
        { label: "Performance & Quality Excellence", url: "/about/operations#performance-quality" },
        { label: "Workplace Environment", url: "/about/operations#workplace-environment" }
      ]
    }
  ];
  const resourcesMegaData = [
    {
      id: "learning",
      label: "Resource Center",
      items: [
        { label: "Case Studies", url: "/resources" },
        { label: "Blogs", url: "/resources/blogs" },
        { label: "Newsletter", url: "/resources/newsletter" },
        { label: "Innovation", url: "https://innovation.telexph.com" }
      ]
    },
    {
      id: "news",
      label: "Industry Use Cases",
      items: [
        { label: "Industry Overview", url: "/resources/industryusecase#overview" },
        { label: "Challenges & Pain Points", url: "/resources/industryusecase#challenges" },
        { label: "Solutions Applied", url: "/resources/industryusecase#solutions" },
        { label: "Scenarios", url: "/resources/industryusecase#scenarios" },
        { label: "Benefits & Results", url: "/resources/industryusecase#results" },
        { label: "Tools & Technology", url: "/resources/industryusecase#tools" },
        { label: "Why Telex", url: "/resources/industryusecase#why-telex" }
      ]
    }
  ];
  const careersMegaData = [
    {
      id: "va-overview",
      label: "VA Center",
      items: [
        { label: "Virtual Assistant Home", url: "/careers" }
      ]
    },
    {
      id: "va-details",
      label: "Virtual Assistant Details",
      items: [
        { label: "Become a VA", url: "/careers/job-details" },
        { label: "Hire a VA", url: "/careers/job-details" }
      ]
    }
  ];
  const getMegaConfig = (label) => {
    if (label === "Services") return { data: servicesMegaData, active: activeServicesTab, setter: setActiveServicesTab, path: "/services" };
    if (label === "About") return { data: aboutMegaData, active: activeAboutTab, setter: setActiveAboutTab, path: "/about" };
    if (label === "Resources") return { data: resourcesMegaData, active: activeResourcesTab, setter: setActiveResourcesTab, path: "/resources" };
    if (label === "Virtual Assistant" || label === "Careers") return { data: careersMegaData, active: activeCareersTab, setter: setActiveCareersTab, path: "/virtual-assistant" };
    return null;
  };
  return <nav className={`fixed w-full z-[1000] top-0 ${poppins.variable} ${openSans.variable}`}>
      <TopBar />
      <div className={`relative bg-white transition-all duration-300 ${navBg ? "shadow-md" : ""}`}>
        <div className="relative h-[60px] lg:h-[80px] flex items-stretch">
          <Link href="/" aria-label="TelexPH home" onClick={() => pathname === "/" && window.scrollTo({ top: 0, behavior: "smooth" })} className="bg-gray-800 flex items-center justify-center h-full relative z-10 pl-3 pr-8 sm:pl-6 sm:pr-12 lg:pl-8 lg:pr-20 w-auto lg:w-[350px]">
            <Image src="/images/Weblogo.webp" alt="Logo" width={250} height={50} className="object-contain w-[140px] sm:w-[180px] lg:w-[250px] h-auto" priority />
          </Link>
          <div className="h-full z-30 w-[40px] lg:w-[60px] -ml-[20px] lg:-ml-[30px] relative block">
            <div className="absolute top-0 left-0 w-full h-full bg-[#a10000]" style={{ clipPath: "polygon(50% 0, 100% 0, 50% 100%, 0 100%)" }} />
          </div>
          <div className="flex flex-grow items-center justify-end h-full pl-4 pr-4 sm:pl-6 sm:pr-8">
            <div className="hidden lg:flex items-center space-x-6 h-full">
              {navLinks.map((link) => {
    const megaConfig = getMegaConfig(link.label);
    const isOpen = openDropdownId === link.id;
    return <div key={link.id} className={`relative h-full flex items-center ${megaConfig ? "" : "pr-[18px] last:pr-0"}`} onMouseEnter={() => handleMouseEnter(link.id)} onMouseLeave={handleMouseLeave}>
                    <Link href={link.url} {...link.external ? { target: "_blank", rel: "noopener noreferrer" } : {}} onClick={(e) => link.label === "Resources" ? e.preventDefault() : handleScrollClick(e, link.url)} className="relative py-[30px] flex items-center gap-1 group" aria-expanded={megaConfig ? isOpen : undefined}>
                      <span className={`font-open-sans-bold text-xs xl:text-sm uppercase tracking-wide transition-colors group-hover:text-[#a10000] ${isOpen ? "text-[#a10000]" : "text-gray-700"}`}>
                        {link.label === "Careers" ? "Virtual Assistant" : link.label}
                      </span>
                      {megaConfig && <HiChevronDown aria-hidden="true" className={`w-3.5 h-3.5 transition duration-200 group-hover:text-[#a10000] ${isOpen ? "rotate-180 text-[#a10000]" : "text-gray-700"}`} />}
                    </Link>
                    <AnimatePresence>
                    {megaConfig && isOpen && <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.15, ease: "easeOut" }} className="absolute top-full left-0 mt-[-2px] origin-top bg-white border-t-2 border-[#a10000] shadow-xl min-w-[550px] z-20 rounded-b-lg flex overflow-hidden">
                        <div className="w-[40%] bg-[#f8fafc] px-6 py-6 border-r border-gray-200 flex flex-col font-poppins">
                          <h3 className="text-[#a10000] font-bold text-[11px] uppercase tracking-widest border-b border-[#a10000]/20 pb-2 mb-4">
                            Explore {link.label === "Careers" ? "VA" : link.label}
                          </h3>
                          <div className="flex flex-col space-y-2">
                            {megaConfig.data.map((cat) => <div key={cat.id} onMouseEnter={() => megaConfig.setter(cat.id)} onClick={cat.url ? () => window.open(cat.url, "_blank", "noopener,noreferrer") : undefined} className={`cursor-pointer transition-all duration-200 text-[13px] flex items-center justify-between py-1.5 px-2 rounded ${megaConfig.active === cat.id ? "text-[#a10000] bg-white shadow-sm font-medium" : "text-gray-500 hover:text-[#a10000]"}`}>
                                <span>{cat.label}</span>
                                <HiChevronRight className={`w-3.5 h-3.5 transition-transform ${megaConfig.active === cat.id ? "translate-x-1" : "opacity-0"}`} />
                              </div>)}
                          </div>
                        </div>
                        <div className="w-[60%] px-8 py-6 bg-white flex flex-col font-poppins">
                          <h3 className="text-[#a10000] font-bold text-[11px] uppercase tracking-widest border-b border-[#a10000]/20 pb-2">
                            {megaConfig.data.find((c) => c.id === megaConfig.active)?.label}
                          </h3>
                          <div className="flex flex-col space-y-3 mt-4">
                            {megaConfig.data.find((c) => c.id === megaConfig.active)?.items.map((item, i) => {
      const label = typeof item === "string" ? item : item.label;
      const url = typeof item === "string" ? megaConfig.path : item.url;
      const external = url.startsWith("/logistics") || url.startsWith("http");
      return <Link key={i} href={url} {...external ? { target: "_blank", rel: "noopener noreferrer" } : {}} onClick={(e) => handleScrollClick(e, url)} className="text-[13px] transition-colors py-0.5 w-fit text-gray-500 hover:text-[#a10000] font-normal">
                                  {label}
                                </Link>;
    })}
                          </div>
                        </div>
                      </motion.div>}
                    </AnimatePresence>
                  </div>;
  })}
            </div>
            <div className="flex shrink-0 items-center space-x-8 ml-auto lg:pl-4">
              <button onClick={() => router.push("/contact")} className="hidden lg:block whitespace-nowrap bg-[#a10000] hover:bg-red-700 text-white px-6 py-2.5 text-sm font-open-sans-bold transition-colors rounded">
                CONTACT US
              </button>
              <button onClick={openNav} className="lg:hidden text-gray-700 p-2"><HiBars3BottomRight className="w-6 h-6" /></button>
            </div>
          </div>
        </div>
      </div>
    </nav>;
};
var stdin_default = Nav;
export {
  stdin_default as default
};
