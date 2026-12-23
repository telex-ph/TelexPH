import LogisticsLegal from "@/components/Logistics/LogisticsLegal";
import ResponsiveNav from "@/components/Home/Navbar/ResponsiveNav";
import Footer from "@/components/Footer/Footer";
import { PRIVACY, TERMS } from "@/data/legal";

export default function SiteTermsPage() {
  return <LogisticsLegal doc={TERMS} other={PRIVACY} nav={<ResponsiveNav />} footer={<Footer />} crumbs={[{ label: "Home", href: "/" }]} />;
}
