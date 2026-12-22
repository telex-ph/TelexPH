import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FONTS } from "@/constant/styles";

const ITEMS = [
  { Icon: MapPin, label: "Our Office", text: "Guimba, Nueva Ecija, Philippines", href: "/location" },
  { Icon: Phone, label: "Call Us", text: "0443252836", href: "tel:+63443252836" },
  { Icon: Mail, label: "Email Us", text: "business@telexph.com", href: "mailto:business@telexph.com" },
  { Icon: Clock, label: "Business Hours", text: "Open 24 Hours" }
];

/* A single row of contact details. */
const ContactInfo = () => {
  return <div style={{ fontFamily: FONTS.rubik }}>
      <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-white sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ Icon, label, text, href }) => {
          const Tile = !href ? "div" : href.startsWith("/") ? Link : "a";
          return (
            <Tile key={label} href={href} className={`${href ? "group transition-colors hover:bg-red-50/50 " : ""}flex flex-col items-center gap-3 border-b border-gray-200 p-7 text-center last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0`}>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-[#a10000] transition-colors group-hover:bg-[#a10000] group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">{label}</span>
              <span className="break-words text-sm font-semibold text-gray-800 transition-colors group-hover:text-[#a10000]">{text}</span>
            </Tile>
          );
        })}
      </div>
    </div>;
};
var stdin_default = ContactInfo;
export {
  stdin_default as default
};
