
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { getApiBaseUrl } from "@/lib/api-base";
import { trackConversion } from "@/lib/track-conversion";
import { subscribeErrorMessage } from "@/lib/subscribe-error";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FooterSubscribe = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const isLoading = status === "loading";
  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !EMAIL_REGEX.test(trimmed)) {
      setStatus("error");
      setMessage("A valid email is required.");
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch(`${getApiBaseUrl()}/newsletter/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed })
      });
      if (res.ok) {
        trackConversion("Newsletter signup", trimmed);
        setStatus("success");
        setEmail("");
        setMessage("Thanks! You're subscribed.");
        return;
      }
      const data = await res.json().catch(() => null);
      if (res.status !== 400 && res.status !== 429) {
        console.error("[newsletter] unexpected response", res.status, data);
      }
      setStatus("error");
      setMessage(subscribeErrorMessage(res.status, data));
    } catch (err) {
      console.error("[newsletter] request failed", err);
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };
  return <div>
      <div className="mb-6">
        <h3 className="font-poppins font-semibold mb-2 text-base text-white uppercase">Subscribe Now</h3>
        <div className="w-12 h-1 bg-[#a10000]" />
      </div>

      <p className="text-xs sm:text-sm text-gray-300 mb-3">
        Subscribe our newsletter to get the latest news and updates!
      </p>
      <form onSubmit={handleSubmit} className="flex border border-gray-500 rounded overflow-hidden">
        <input
    type="email"
    aria-label="Email address"
    placeholder="Enter your email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    disabled={isLoading}
    className="px-3 py-3 sm:py-3.5 w-full bg-transparent text-sm focus:outline-none disabled:opacity-60"
  />
        <button
    type="submit"
    disabled={isLoading}
    aria-label="Subscribe"
    className="grid place-items-center bg-[#a10000] px-3.5 text-white transition-colors hover:bg-[#850000] disabled:opacity-60"
  >
          {isLoading ? <span
    aria-hidden="true"
    className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"
  /> : <ArrowRight size={18} aria-hidden="true" />}
        </button>
      </form>

      <p
    aria-live="polite"
    className={`mt-2 text-xs sm:text-sm min-h-[1rem] ${status === "success" ? "text-green-400" : status === "error" ? "text-[#a10000]" : ""}`}
  >
        {message}
      </p>
    </div>;
};
var stdin_default = FooterSubscribe;
export {
  stdin_default as default
};
