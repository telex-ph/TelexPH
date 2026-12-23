import { DEFAULT_MAX_WIDTH_CLASS } from "@/constant/layout";
import { FONT_CLASSES } from "@/constant/styles";
const FooterBottom = ({ privacyHref = "/privacy-policy", termsHref = "/terms-and-conditions" }) => {
  return <div
    className={`border-t border-gray-700 mt-0 py-4 px-6 text-sm text-gray-400 flex flex-col md:flex-row items-center justify-between mx-auto ${DEFAULT_MAX_WIDTH_CLASS} ${FONT_CLASSES.rubikRegular}`}
  >
            {
    /* Left side */
  }
            <div>
                © {new Date().getFullYear()}
                <span className={`text-white ${FONT_CLASSES.openSansBold}`}> TelexPH</span>
            </div>

            {
    /* Right side */
  }
            <div className="flex space-x-6 mt-1 md:mt-0">
                <a href={privacyHref} className={`inline-block py-1.5 hover:text-white transition ${FONT_CLASSES.rubikRegular}`}>Privacy Policy</a>
                <a href={termsHref} className={`inline-block py-1.5 hover:text-white transition ${FONT_CLASSES.rubikRegular}`}>Terms and Conditions</a>
            </div>
        </div>;
};
var stdin_default = FooterBottom;
export {
  stdin_default as default
};
