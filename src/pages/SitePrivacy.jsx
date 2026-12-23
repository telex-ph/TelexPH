import LogisticsLegal from "@/components/Logistics/LogisticsLegal";
import ResponsiveNav from "@/components/Home/Navbar/ResponsiveNav";
import Footer from "@/components/Footer/Footer";
import { PRIVACY, TERMS } from "@/data/legal";

export default function SitePrivacyPage() {
  return <LogisticsLegal doc={PRIVACY} other={TERMS} nav={<ResponsiveNav />} footer={<Footer />} crumbs={[{ label: "Home", href: "/" }]} />;
}
