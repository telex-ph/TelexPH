// Footer brand column
import { Mail, Phone, MapPin } from "lucide-react";
import SocialLinks from "@/components/common/SocialLinks";
import FooterLogo from "./FooterLogo";
import { DISCOVERY_CALL_URL } from "@/constant/links";

const CONTACT_LINE = "flex items-start gap-3 text-sm sm:text-base text-gray-300";
const FooterBrand = () => {
  return <div>
      <FooterLogo />

      <ul className="mt-6 space-y-3">
        <li className={CONTACT_LINE}>
          <Mail className="mt-[3px] w-5 h-5 shrink-0 text-[#FE0B0B]" aria-hidden="true" />
          <a href="mailto:business@telexph.com" className="inline-block py-1 -my-1 hover:text-white transition-colors break-all">business@telexph.com</a>
        </li>
        <li className={CONTACT_LINE}>
          <Phone className="mt-[3px] w-5 h-5 shrink-0 text-[#FE0B0B]" aria-hidden="true" />
          <span>0443252836</span>
        </li>
        <li className={CONTACT_LINE}>
          <MapPin className="mt-[3px] w-5 h-5 shrink-0 text-[#FE0B0B]" aria-hidden="true" />
          <span>Guimba, Nueva Ecija, Philippines</span>
        </li>
      </ul>

      <a
    href={DISCOVERY_CALL_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block mt-6 px-4 py-2 rounded-md bg-[#a10000] hover:bg-[#850000] text-white text-sm font-semibold transition-colors"
  >
        Book a 15-minute call
      </a>

      <SocialLinks className="mt-6 flex gap-4 text-white" />
    </div>;
};
var stdin_default = FooterBrand;
export {
  stdin_default as default
};
