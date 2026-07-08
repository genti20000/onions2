import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

const footerLinks = [
  ["Shop", "/shop"],
  ["Fit Guide", "/fit-guide"],
  ["Fabric & Care", "/fabric-care"],
  ["Production", "/sustainability"],
  ["Shipping & Returns", "/shipping-returns"],
  ["Contact", "/contact"],
  ["Privacy Policy", "/privacy-policy"],
  ["Terms", "/terms"],
];

export function SiteFooter() {
  return (
    <footer className="border-t border-mist bg-[#f5f2ed] pb-8 pt-16">
      <div className="page-container grid gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <BrandLogo imageClassName="h-14" />
          <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
            Premium plain T-shirts. Refined cut, substantial cotton, no visible logo.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-y-4 text-sm md:grid-cols-3">
          {footerLinks.map(([label, href]) => (
            <Link href={href} key={href} className="text-muted transition-colors hover:text-ink">
              {label}
            </Link>
          ))}
        </div>
      </div>
      <div className="page-container mt-16 flex flex-col gap-2 text-xs text-muted sm:flex-row sm:justify-between">
        <p>&copy; {new Date().getFullYear()} No Onions. All rights reserved.</p>
        <p>Designed in London. Made with consideration.</p>
      </div>
    </footer>
  );
}
