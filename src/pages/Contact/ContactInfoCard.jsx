
import Image from "next/image";
import SocialLinks from "@/components/common/SocialLinks";
import { COLORS, FONTS, FONT_WEIGHTS } from "@/constant/styles";
const ContactInfoCard = () => {
  return <div className="flex flex-col p-6 space-y-6 bg-white rounded-lg shadow-xl border border-gray-50 h-full">
      <div className="w-full h-48 relative overflow-hidden rounded-md">
        <Image
    src="/images/about1.webp"
    alt="The TelexPH team"
    fill
    className="object-cover"
    style={{ objectPosition: "50% 40%" }}
    sizes="(max-width: 768px) 100vw, 33vw"
  />
      </div>

      <div className="space-y-3">
        <h3
    className="text-xl font-bold"
    style={{
      color: COLORS.dark,
      fontFamily: FONTS.poppins
    }}
  >
          Not sure what you need?
        </h3>
        <p
    className="text-sm text-gray-600"
    style={{
      fontFamily: FONTS.rubik
    }}
  >
          Tell us about your workflows, service hours, and customer needs. We
          will help you shape the right support team.
        </p>
      </div>

      <hr className="border-gray-100" />

      <div className="flex justify-between items-start pt-2">
        <div>
          <p
    className="text-xs uppercase tracking-wider mb-1 text-gray-500"
    style={{
      fontFamily: FONTS.rubik,
      fontWeight: FONT_WEIGHTS.semibold
    }}
  >
            Support Center
          </p>
          <a
    href="tel:+63443252836"
    className="text-lg font-semibold transition-colors duration-200 hover:underline"
    style={{
      color: COLORS.primary,
      fontFamily: FONTS.poppins
    }}
  >
            0443252836
          </a>
        </div>

        <div className="text-right">
          <p
    className="text-xs uppercase tracking-wider mb-2 text-gray-500"
    style={{
      fontFamily: FONTS.rubik,
      fontWeight: FONT_WEIGHTS.semibold
    }}
  >
            Follow Us
          </p>
          <SocialLinks className="flex justify-end gap-3 text-gray-600" iconClass="w-4 h-4" />
        </div>
      </div>
    </div>;
};
export {
  ContactInfoCard
};
