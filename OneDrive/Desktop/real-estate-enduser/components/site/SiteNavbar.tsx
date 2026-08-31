"use client";

import { Building2, Menu, X, LogIn } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import Link from "next/link"
const navItems = [
  { to: "/", label: "الرئيسية" },
  { to: "/properties", label: "العقارات" },
  { to: "/projects", label: "المشاريع" },
  { to: "/about", label: "من نحن" },
  { to: "/contact", label: "تواصل معنا" }
  // { to: "/features", label: "المميزات" },
  // { to: "/pricing", label: "الأسعار" },
  // { to: "/customers", label: "العملاء" },
  // { to: "/resources", label: "المصادر" },
  // { to: "/about", label: "من نحن" },
  // { to: "/contact", label: "تواصل" },
];

const SiteNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${transparent
        ? "bg-transparent border-b border-transparent"
        : "bg-[hsl(220_30%_7%/0.85)] backdrop-blur-xl border-b border-[hsl(40_30%_25%/0.2)]"
        }`}
    >
      <div className="container mx-auto flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center luxury-shadow">
            <Building2 className="w-5 h-5 text-[hsl(220_30%_10%)]" />
          </div>
          <div>
            <h1 className="font-heading font-bold text-xl text-[hsl(40_30%_95%)]">عقاري</h1>
            <p className="text-[10px] tracking-[0.2em] uppercase gold-text font-semibold">REAL ESTATE SAAS</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((it) => (
            <Link
              key={it.to}
              href={it.to}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-all relative ${it.to === pathname
                ? "text-[hsl(40_70%_60%)]"
                : "text-[hsl(40_15%_85%)] hover:text-[hsl(40_70%_60%)]"
                }`
              }
            >

              <>
                {it.label}
                {it.to === pathname && (
                  <span className="absolute -bottom-1 right-1/2 translate-x-1/2 w-6 h-0.5 gold-gradient rounded-full" />
                )}
              </>

            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/login"
            className="flex items-center gap-2 text-sm text-[hsl(40_15%_85%)] hover:text-[hsl(40_70%_60%)] transition-colors"
          >
            <LogIn className="w-4 h-4" />
            تسجيل الدخول
          </Link>
          <Button asChild className="gold-gradient text-[hsl(220_30%_10%)] hover:opacity-90 font-semibold">
            <Link href="/signup">ابدأ تجربتك المجانية</Link>
          </Button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden w-10 h-10 rounded-lg border gold-border text-[hsl(40_30%_95%)] flex items-center justify-center"
          aria-label="القائمة"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[hsl(220_30%_7%)] border-t border-[hsl(40_30%_25%/0.2)]">
          <div className="container mx-auto py-4 flex flex-col gap-1">
            {navItems.map((it) => (
              <Link
                key={it.to}
                href={it.to}
                // end={it.to === "/"}
                className={
                  `px-4 py-3 rounded-lg text-sm font-medium ${it.to === pathname
                    ? "bg-[hsl(40_70%_55%/0.1)] text-[hsl(40_70%_60%)]"
                    : "text-[hsl(40_15%_85%)]"
                  }`
                }
              >
                {it.label}
              </Link>
            ))}
            <Button asChild className="gold-gradient text-[hsl(220_30%_10%)] mt-2 font-semibold">
              <Link href="/signup">ابدأ تجربتك المجانية</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default SiteNavbar;
