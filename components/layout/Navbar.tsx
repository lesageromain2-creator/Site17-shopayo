"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/boutique", label: "Boutique" },
  { href: "/galerie", label: "Galerie" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-divider">
      <div className="max-w-[1200px] mx-auto px-4 md:px-10 flex items-center justify-between h-[82px]">
        <Link
          href="/"
          className="font-display text-[30px] leading-[92%] tracking-[-0.03em] text-link"
        >
          Le Shopayado
        </Link>
        <button
          type="button"
          className="md:hidden p-2 text-body"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </>
            )}
          </svg>
        </button>
        <div
          className={`absolute md:static top-[82px] left-0 right-0 bg-white md:bg-transparent border-b border-divider md:border-0 ${open ? "block" : "hidden md:flex"} md:flex flex-col md:flex-row gap-10 md:gap-10 py-6 md:py-0 px-4 md:px-0`}
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`font-heading font-bold text-caption uppercase text-[14px] leading-[140%] tracking-[0.02em] text-link hover:opacity-80 transition-opacity ${pathname === href ? "opacity-100" : ""}`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
