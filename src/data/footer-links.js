// Footer link columns
import { SERVICE_PAGES } from "./service-pages.js";

export const SERVICE_LABELS = {
  "/customer-service-outsourcing-philippines": "Customer Service Outsourcing",
  "/virtual-assistant-philippines": "Virtual Assistants Philippines",
  "/hire-virtual-assistant-philippines": "Hire a Virtual Assistant",
  "/gohighlevel": "GoHighLevel Services",
  "/gohighlevel/va": "GoHighLevel VA",
  "/gohighlevel/admin-services": "GoHighLevel Admin Services",
  "/gohighlevel/white-label-support": "GoHighLevel White Label Support",
};
const labelOrder = (path) => {
  const i = Object.keys(SERVICE_LABELS).indexOf(path);
  return i === -1 ? Infinity : i;
};

const serviceLinks = [...SERVICE_PAGES]
  .sort((a, b) => labelOrder(a.path) - labelOrder(b.path))
  .map((p) => ({ href: p.path, label: SERVICE_LABELS[p.path] ?? p.h1 }));

export const FOOTER_COLUMNS = [
  {
    title: "Services",
    links: [{ href: "/services", label: "All Services" }, ...serviceLinks, { href: "/logistics", label: "Logistics Support" }],
  },
  {
    title: "Resources",
    links: [
      { href: "/resources", label: "Case Studies" },
      { href: "/resources/blogs", label: "Blog" },
      { href: "/resources/newsletter", label: "Newsletter" },
      { href: "/resources/industryusecase", label: "Industry Use Cases" },
      { href: "/faq", label: "FAQ" },
      { href: "/careers", label: "Careers" },
      { href: "/apply", label: "Apply Now" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/platform", label: "Expertise" },
      { href: "/about/operations", label: "Operations" },
      { href: "/about/compliance-security", label: "Compliance" },
      { href: "/about/hardware-infrastructure", label: "Infrastructure" },
      { href: "/location", label: "Location" },
      { href: "/contact", label: "Contact" },
    ],
  },
];
