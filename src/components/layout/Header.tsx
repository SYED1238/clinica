"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { navigation } from "@/data/navigation";
import { CLINIC_NAME, CONTACT } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Floating Capsule Bar */}
      <div
        className={`mx-4 md:mx-8 my-4 max-w-5xl lg:mx-auto h-16 rounded-full border transition-all duration-500 ease-out pointer-events-auto flex items-center justify-between px-4 md:px-6 shadow-[0_12px_40px_rgba(15,23,42,0.06)] ${
          scrolled
            ? "bg-white/75 backdrop-blur-xl border-white/80 shadow-[0_20px_40px_rgba(15,23,42,0.08)]"
            : "bg-white/45 backdrop-blur-lg border-white/50"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          aria-label={`${CLINIC_NAME} - Home`}
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M12 4v16M4 12h16" />
            </svg>
          </div>
          <span className="font-heading text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
            {CLINIC_NAME}<span className="text-primary font-serif">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main navigation">
          {navigation.map((item) => (
            <div
              key={item.label}
              className="relative group"
              onMouseEnter={() => item.children && setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href={item.href}
                className="relative px-4 py-2 text-xs font-bold text-muted hover:text-foreground transition-all rounded-full hover:bg-muted-light/80 inline-flex items-center gap-1.5"
              >
                {item.label}
                {item.children && (
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="mt-0.5 opacity-60 group-hover:rotate-180 transition-transform duration-300">
                    <path d="M3 5l3 3 3-3" />
                  </svg>
                )}
              </Link>

              {/* Dropdown with Modern Card Styling */}
              {item.children && openDropdown === item.label && (
                <div className="absolute top-full left-0 pt-3 animate-slide-down">
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-border/80 shadow-[0_16px_36px_rgba(0,0,0,0.08)] p-2.5 min-w-[240px] space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-muted hover:text-foreground hover:bg-muted-light rounded-xl transition-all"
                      >
                        <span>{child.label}</span>
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px]">➔</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${CONTACT.emergency}`}
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-emergency bg-emergency-light/60 hover:bg-emergency hover:text-white rounded-full transition-all shadow-[0_4px_12px_rgba(239,68,68,0.12)] hover:scale-105 active:scale-95 duration-300"
            aria-label="Emergency call"
          >
            <span className="w-2 h-2 rounded-full bg-emergency animate-pulse" />
            Emergency
          </a>
          <Button
            href="/appointment"
            size="sm"
            className="hidden sm:inline-flex rounded-full font-bold text-xs px-5 py-2.5 shadow-md shadow-primary/10 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
          >
            Book Appointment
          </Button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-muted-light/60 hover:bg-muted-light transition-colors pointer-events-auto"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <div className="w-5 h-4 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-foreground rounded transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
              <span className={`w-full h-0.5 bg-foreground rounded transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`w-full h-0.5 bg-foreground rounded transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden fixed inset-x-4 top-[84px] bottom-4 bg-white/95 backdrop-blur-md rounded-2xl border border-border/80 shadow-2xl z-50 transition-all duration-500 overflow-y-auto pointer-events-auto ${
          mobileOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible pointer-events-none"
        }`}
      >
        <nav className="p-6 space-y-2" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <div key={item.label} className="border-b border-border/40 pb-2 last:border-0 last:pb-0">
              {item.children ? (
                <button
                  onClick={() => setMobileDropdown(mobileDropdown === item.label ? null : item.label)}
                  className="w-full flex items-center justify-between px-3 py-3 text-sm font-bold text-foreground hover:bg-muted-light rounded-full transition-colors cursor-pointer text-left"
                >
                  <span>{item.label}</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className={`transition-transform duration-300 ${mobileDropdown === item.label ? "rotate-90" : ""}`}
                  >
                    <path d="M6 4l4 4-4 4" />
                  </svg>
                </button>
              ) : (
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-3 py-3 text-sm font-bold text-foreground hover:bg-muted-light rounded-full transition-colors"
                >
                  {item.label}
                </Link>
              )}
              {item.children && mobileDropdown === item.label && (
                <div className="pl-3 mt-1 space-y-1 animate-slide-down">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      onClick={() => {
                        setMobileOpen(false);
                        setMobileDropdown(null);
                      }}
                      className="block px-3 py-2.5 text-xs font-semibold text-muted hover:text-foreground hover:bg-muted-light/60 rounded-lg transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-6 space-y-3">
            <Button href="/appointment" size="lg" className="w-full rounded-full">
              Book Appointment
            </Button>
            <Button
              variant="emergency"
              size="lg"
              className="w-full rounded-full"
              href={`tel:${CONTACT.emergency}`}
            >
              🚨 Emergency Call
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
