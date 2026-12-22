import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { FOOTER_COLUMNS } from "@/data/footer-links";

// Footer link columns
const DROPDOWNS = ["Services", "Resources"];
const HEADING = "font-poppins font-semibold text-base text-white uppercase";

const FooterColumn = ({ col }) => {
  const [open, setOpen] = useState(false);
  const dropdown = DROPDOWNS.includes(col.title);
  const listId = `footer-links-${col.title.toLowerCase()}`;
  return <nav aria-label={`Footer ${col.title}`} className={dropdown ? "border-b border-gray-700 sm:border-0" : ""}>
      <div className={`mb-6 ${dropdown ? "hidden sm:block" : "pt-6 sm:pt-0"}`}>
        <h3 className={`${HEADING} mb-2`}>{col.title}</h3>
        <div className="w-12 h-1 bg-[#a10000]" />
      </div>
      {dropdown && <h3 className="sm:hidden">
          <button
    type="button"
    aria-expanded={open}
    aria-controls={listId}
    onClick={() => setOpen((v) => !v)}
    className="font-poppins font-semibold flex w-full items-center justify-between py-4 text-left text-sm text-white"
  >
            {col.title}
            <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        </h3>}
      <ul id={listId} className={`space-y-3 py-1 sm:py-0 ${dropdown && !open ? "hidden sm:block" : ""} ${dropdown ? "pb-4 sm:pb-0" : ""}`}>
        {col.links.map((l) => <li key={l.href}>
            <Link href={l.href} className="text-sm sm:text-base text-gray-300 hover:text-white transition-colors">{l.label}</Link>
          </li>)}
      </ul>
    </nav>;
};

const FooterLinks = () => {
  return <div className="border-t border-gray-700 sm:contents sm:border-0">
      {FOOTER_COLUMNS.map((col) => <FooterColumn key={col.title} col={col} />)}
    </div>;
};
var stdin_default = FooterLinks;
export {
  stdin_default as default
};
