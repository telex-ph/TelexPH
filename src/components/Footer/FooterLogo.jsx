// Footer logo
import { localImage } from "@/shared/Image";
const FooterLogo = () => {
  return <div>
      <div className="flex flex-col items-start">
        <img
    loading="lazy"
    decoding="async"
    src={localImage("/images/logo.png", 640)}
    alt="Telex Logo"
    width={500}
    height={500}
    className="w-40 h-auto"
    style={{ margin: "-0.78rem 0 0 -0.52rem" }}
  />
        <p className="text-gray-400 text-xs sm:text-sm uppercase font-open-sans-bold" style={{ letterSpacing: "0.25em" }}>Scale Smarter</p>
      </div>
    </div>;
};
var stdin_default = FooterLogo;
export {
  stdin_default as default
};
