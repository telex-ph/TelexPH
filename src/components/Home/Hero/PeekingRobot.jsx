import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Poppins, Open_Sans } from "next/font/google";
import Robot, { useRobot } from "../../Robot";
import HighLevelMessage from "./HighLevelMessage";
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

const ENTER_MS = 2000;

/* The robot peeks in from the left edge and steps out while it is doing something. */
const PeekingRobot = ({ showMessage = true }) => {
  const reduce = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const robot = useRobot(entered);

  useEffect(() => {
    const id = setTimeout(() => setEntered(true), ENTER_MS);
    return () => clearTimeout(id);
  }, []);

  return <motion.div
    ref={robot.ref}
    {...robot.handlers}
    initial={{ x: -250 }}
    animate={{ x: !entered ? -250 : robot.current === "idle" ? -50 : 0 }}
    transition={{ duration: reduce ? 0 : 0.8, ease: "easeOut" }}
    className={`absolute bottom-0 left-0 z-50 cursor-pointer ${poppins.variable} ${openSans.variable}`}
    whileHover={{ x: 0 }}
  >
      <Robot robot={robot} className="w-[180px] h-[220px]" />
      {showMessage && <HighLevelMessage />}
    </motion.div>;
};
var stdin_default = PeekingRobot;
export {
  stdin_default as default
};
