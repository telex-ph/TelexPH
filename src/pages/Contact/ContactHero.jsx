import Link from "next/link";
import {
  COLORS,
  FONTS,
  TYPOGRAPHY,
  FONT_WEIGHTS,
  getColorWithOpacity
} from "@/constant/styles";
function LocationHero() {
  return <section
    className="pt-28 lg:pt-32 pb-12 overflow-hidden"
    style={{ backgroundColor: COLORS.white }}
  >
      <div
    aria-hidden="true"
    className="text-center text-[13vw] md:text-[7rem] lg:text-[8rem]
                   opacity-15 select-none pointer-events-none
                   leading-none whitespace-nowrap -mb-[4vw] md:-mb-10"
    style={{
      fontFamily: TYPOGRAPHY.heading.fontFamily,
      fontWeight: TYPOGRAPHY.heading.fontWeight
    }}
  >
        <span
    style={{
      WebkitTextStroke: `1px ${COLORS.dark}`,
      WebkitTextFillColor: "transparent",
      opacity: 0.85
    }}
  >
          CONTACT US
        </span>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1
    className="text-3xl md:text-5xl mb-6 tracking-tight uppercase"
    style={{
      fontFamily: TYPOGRAPHY.heading.fontFamily,
      fontWeight: TYPOGRAPHY.heading.fontWeight,
      color: COLORS.black
    }}
  >
            Contact TelexPH About a Dedicated Support Team
          </h1>
          <p
    className="text-base md:text-lg max-w-xl mx-auto mb-6"
    style={{
      fontFamily: FONTS.rubik,
      color: getColorWithOpacity("dark", 0.7)
    }}
  >
            Have a question about our services, or want to explore a
            partnership? Our team can help with your outsourcing and staffing
            needs. Send us a message, call, or visit our office.
          </p>
          <div
    className="text-sm"
    style={{
      fontFamily: FONTS.openSans,
      fontWeight: FONT_WEIGHTS.medium,
      color: getColorWithOpacity("dark", 0.7)
    }}
  >
            <Link
    href="/"
    className="transition-colors"
    style={{ color: getColorWithOpacity("dark", 0.7) }}
    onMouseEnter={(e) => e.currentTarget.style.color = COLORS.primary}
    onMouseLeave={(e) => e.currentTarget.style.color = getColorWithOpacity("dark", 0.7)}
  >
              Home
            </Link>
            <span className="mx-2">&gt;&gt;</span>
            <span style={{ color: COLORS.primary }}>Contact</span>
          </div>
        </div>
      </div>
    </section>;
}
export {
  LocationHero as default
};
