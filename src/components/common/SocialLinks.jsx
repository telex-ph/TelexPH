// Social icon links
import { SiFacebook, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

const ClutchIcon = ({ className }) => <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    <path d="M76 28.1A34 34 0 1 0 76 71.9" fill="none" stroke="currentColor" strokeWidth="22" />
    <circle cx="50" cy="50" r="12" fill="#E62415" />
  </svg>;
const SOCIALS = [
  ["Facebook", "https://www.facebook.com/telexphilippines", SiFacebook],
  ["LinkedIn", "https://www.linkedin.com/company/telex-ph/", FaLinkedin],
  ["Instagram", "https://www.instagram.com/telexph/", SiInstagram],
  ["Clutch", "https://clutch.co/profile/telexph", ClutchIcon]
];
const SocialLinks = ({ className = "flex gap-4", iconClass = "w-5 h-5" }) => {
  return <div className={className}>
      {SOCIALS.map(([label, href, Icon]) => <a
    key={label}
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="p-1.5 -m-1.5 hover:opacity-80 transition-opacity"
  >
          <Icon className={iconClass} />
        </a>)}
    </div>;
};
var stdin_default = SocialLinks;
export {
  stdin_default as default
};
