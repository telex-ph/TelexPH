
import { useState } from "react";
import TurnstileWidget from "@/components/Turnstile/TurnstileWidget";
import { getContactAdminUrl } from "@/lib/api-base";
import { AtSign, MessageSquare, Send, ShieldCheck, User } from "lucide-react";
import { COLORS, FONTS, FONT_WEIGHTS } from "@/constant/styles";
import { setVisitorEmail } from "@/lib/page-view-session";
import { trackConversion } from "@/lib/track-conversion";
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  // A token works once, so a new widget is mounted after every send attempt.
  const [turnstileKey, setTurnstileKey] = useState(0);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!turnstileToken) {
      setStatus(
        "\u26A0\uFE0F Please wait a moment, or tick the box if one appears, then send again. You can also email business@telexph.com."
      );
      return;
    }
    setIsSubmitting(true);
    setStatus("");
    try {
      const response = await fetch(getContactAdminUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, turnstileToken })
      });
      if (response.ok) {
        setVisitorEmail(formData.email);
        trackConversion("Contact form", formData.email);
        setStatus(
          "\u2705 Your message has been sent successfully! We will contact you shortly."
        );
        setFormData({ name: "", email: "", message: "" });
      } else {
        const data = await response.json().catch(() => ({}));
        setStatus(`\u274C ${data.error || data.message || "Your message was not sent. Please try again."}`);
      }
    } catch (error) {
      setStatus("\u26A0\uFE0F Network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
      setTurnstileToken("");
      setTurnstileKey((k) => k + 1);
    }
  };
  const inputStyle = `w-full pl-11 pr-4 py-3 text-sm border border-gray-300 bg-white rounded-lg focus:ring-2 focus:ring-[#a10000]/20 focus:border-[#a10000] focus:outline-none transition placeholder-gray-400`;
  const iconStyle = "pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-gray-400 transition-colors group-focus-within:text-[#a10000]";
  return <div
    className="h-full p-8 lg:p-12"
    style={{ backgroundColor: COLORS.white }}
  >
      <div className="mb-8">
        <h3
    className="text-2xl tracking-tight"
    style={{
      fontFamily: FONTS.poppins,
      fontWeight: FONT_WEIGHTS.bold,
      color: COLORS.black
    }}
  >
          Send us a message
        </h3>
        <p className="mt-1 text-sm text-gray-500" style={{ fontFamily: FONTS.rubik }}>
          Fill out the form and our team will get back to you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="group relative">
          <User aria-hidden className={iconStyle} />
          <input
    type="text"
    name="name"
    placeholder="Full Name"
    value={formData.name}
    onChange={handleChange}
    required
    className={inputStyle}
  />
        </div>
        <div className="group relative">
          <AtSign aria-hidden className={iconStyle} />
          <input
    type="email"
    name="email"
    placeholder="Email Address"
    value={formData.email}
    onChange={handleChange}
    required
    className={inputStyle}
  />
        </div>

        <div className="group relative">
          <MessageSquare aria-hidden className={iconStyle} />
          <textarea
    name="message"
    placeholder="Your Message or Inquiry"
    value={formData.message}
    onChange={handleChange}
    required
    rows={5}
    className={`${inputStyle} resize-none`}
  />
        </div>

        {/* Hidden unless Cloudflare needs the visitor to confirm. */}
        <TurnstileWidget
          key={turnstileKey}
          appearance="interaction-only"
          onVerify={setTurnstileToken}
          onExpire={() => setTurnstileToken("")}
        />

        <button
    type="submit"
    disabled={isSubmitting}
    className={`w-full text-white font-semibold py-3.5 px-6 rounded-lg transition duration-300 ${isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-[#a10000] hover:bg-[#8a0000] active:scale-[0.99]"}`}
    style={{ fontFamily: FONTS.poppins, fontWeight: FONT_WEIGHTS.bold }}
  >
          <span className="inline-flex items-center justify-center gap-2">
            {isSubmitting ? "Sending..." : <>Send Message <Send className="h-4 w-4" /></>}
          </span>
        </button>
        <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500" style={{ fontFamily: FONTS.rubik }}>
          <ShieldCheck className="h-3.5 w-3.5" /> Your details are safe with us.
        </p>

        {status && <p
    className={`text-center text-sm pt-2 ${status.startsWith("\u2705") ? "text-green-600" : "text-red-600"}`}
    style={{ fontFamily: FONTS.poppins }}
  >
            {status}
          </p>}
      </form>
    </div>;
};
var stdin_default = ContactForm;
export {
  stdin_default as default
};
