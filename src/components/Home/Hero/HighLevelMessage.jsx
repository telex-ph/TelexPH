
import { motion } from "framer-motion";
import { Poppins, Open_Sans } from "next/font/google";
import { FONT_CLASSES, COLORS } from "@/constant/styles";
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["900"],
  variable: "--font-poppins",
  display: "swap"
});
const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-open-sans",
  display: "swap"
});
const HighLevelMessage = () => {
  return <motion.div
    initial={{ opacity: 0, scale: 0.8, x: -20 }}
    animate={{ opacity: 1, scale: 1, x: 0 }}
    transition={{ duration: 0.5, delay: 3, ease: "easeOut" }}
    className="absolute left-[180px] bottom-[80px] bg-white px-4 sm:px-7 py-2.5 sm:py-3 rounded-2xl shadow-2xl w-[270px] sm:w-auto sm:min-w-[330px] border-2 border-gray-200 flex items-center gap-3"
  >
      {
    /* Bubble Tail */
  }
      <div className="absolute left-[-12px] bottom-[20px] sm:bottom-[45px] w-0 h-0 border-r-[15px] border-r-white border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent" />

      {
    /* Logo with rounded corners */
  }
      <img
    src="/images/unnamed.png"
    alt="HighLevel Admins Logo"
    className="w-12 h-12 sm:w-15 sm:h-15 object-contain mr-0 sm:mr-2 flex-shrink-0 rounded-xl"
    loading="lazy"
  />

      {
    /* Text Section */
  }
      <div className="flex flex-col leading-tight whitespace-normal sm:whitespace-nowrap">
        {
    /* HighLevel badge */
  }
        <span
    className={`text-sm sm:text-base ${FONT_CLASSES.poppinsBlack}`}
    style={{ color: "#7a0000" }}
  >
          HighLevel Certified Admin on our team
        </span>

        {
    /* Description */
  }
        <p
    className={`hidden sm:block text-xs mt-1 whitespace-normal ${FONT_CLASSES.rubikRegular}`}
    style={{ color: "#6b7280" }}
  >
          We build, automate, and optimize your CRM, funnels, and workflows.
        </p>
      </div>
    </motion.div>;
};
var stdin_default = HighLevelMessage;
export {
  stdin_default as default
};
