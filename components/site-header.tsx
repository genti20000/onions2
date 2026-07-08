"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { CartDrawer } from "@/components/cart-drawer";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/fit-guide", label: "Fit Guide" },
  { href: "/fabric-care", label: "Fabric & Care" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-mist bg-canvas/90 backdrop-blur-md">
      <div className="hidden h-9 items-center justify-center border-b border-mist bg-[#f4f1ec] text-[10px] uppercase tracking-[0.25em] text-muted sm:flex">
        Signature Core Tee / Recommended / £45 / Complimentary shipping over £90
      </div>
      <div className="page-container flex h-[68px] items-center justify-between">
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Open navigation">
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        <BrandLogo imageClassName="h-10 sm:h-11" />
        <nav className="hidden items-center gap-9 text-xs uppercase tracking-[0.16em] lg:flex">
          {links.map((link) => (
            <Link key={link.href} className="fine-link py-2" href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <CartDrawer />
      </div>
      {open && (
        <nav className="border-t border-mist bg-canvas px-6 pb-7 pt-4 lg:hidden">
          {links.map((link) => (
            <Link key={link.href} onClick={() => setOpen(false)} className="block py-3 text-sm uppercase tracking-[0.15em]" href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
