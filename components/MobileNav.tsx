"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navAfter, navBefore, roleCategories } from "@/lib/nav";
import { cn } from "@/lib/utils";

const linkClass = "block rounded-lg px-3 py-3 text-base font-medium text-brand-navy/80 hover:bg-brand-teal/5 hover:text-brand-navy";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [rolesOpen, setRolesOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu whenever the route changes (including back/forward)
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setRolesOpen(false);
  }

  // Close on Escape and stop the page scrolling behind the open menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 flex h-10 w-10 items-center justify-center rounded-lg text-brand-navy hover:bg-brand-teal/5"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>

      {open && (
        <>
          {/* The header's backdrop-blur makes it the containing block, so position against it rather than the viewport */}
          <div className="absolute inset-x-0 top-full z-40 h-[100dvh] bg-brand-navy/20" onClick={close} aria-hidden="true" />
          <nav
            id="mobile-nav"
            aria-label="Main"
            className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-black/10 bg-white px-6 pb-6 pt-2 shadow-xl"
          >
            {navBefore.map((item) => (
              <Link key={item.href} href={item.href} onClick={close} className={linkClass}>
                {item.label}
              </Link>
            ))}

            <button
              type="button"
              aria-expanded={rolesOpen}
              onClick={() => setRolesOpen((v) => !v)}
              className={cn(linkClass, "flex w-full items-center justify-between text-left")}
            >
              Roles
              <svg
                className={cn("h-5 w-5 shrink-0 transition-transform duration-200", rolesOpen && "rotate-180")}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {rolesOpen && (
              <div className="mb-1 ml-3 border-l border-black/10 pl-2">
                {roleCategories.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    onClick={close}
                    className="block rounded-lg px-3 py-2.5 text-sm text-brand-navy/70 hover:bg-brand-teal/5 hover:text-brand-navy"
                  >
                    {cat.label}
                  </Link>
                ))}
                <Link
                  href="/services"
                  onClick={close}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-brand-navy/60 hover:bg-brand-teal/5 hover:text-brand-navy"
                >
                  All Roles →
                </Link>
              </div>
            )}

            {navAfter.map((item) => (
              <Link key={item.href} href={item.href} onClick={close} className={linkClass}>
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={close}
              className="mt-4 block rounded-full bg-brand-teal px-4 py-3 text-center text-base font-semibold text-white shadow-soft hover:opacity-95"
            >
              Contact Us
            </Link>
          </nav>
        </>
      )}
    </div>
  );
}
