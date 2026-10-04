"use client";

import { Menu, X, LogIn, Building2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useParams, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { getData } from "@/services/services";
const SiteNavbar = () => {
  const { companyId } = useParams()
  const navItems = [
    { to: `/${companyId}`, label: "الرئيسية" },
    { to: `/${companyId}/properties`, label: "العقارات" },
    { to: `/${companyId}/projects`, label: "المشاريع" },
    { to: `/${companyId}/services`, label: "خدماتنا" },
    { to: `/${companyId}/about`, label: "من نحن" },
    { to: `/${companyId}/contact`, label: "تواصل" },
  ];

  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { data: websiteSettingsRes } = useQuery({
    queryKey: [companyId],
    queryFn: () => getData(`website-settings/public/${companyId}`),
    enabled: !!companyId
  })
  const websiteSettingsName = websiteSettingsRes?.name;
  const logo = websiteSettingsRes?.websiteSettings?.logo?.url

  return (
    <header
      className={`fixed bg-lux-bg top-0 inset-x-0 z-50 transition-all duration-500`}
    >
      <div className="w-[90%] mx-auto flex items-center justify-between h-20">
        <Link href={`/${companyId}`} className="flex items-center gap-3">
          {logo && <Image src={logo} alt={websiteSettingsName} width={44} height={44} className="w-full rounded-lg h-full object-cover" />}
          {!logo && <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center luxury-shadow">
            <Building2 />
          </div>}
          <div>
            <h1 className="font-heading font-bold text-xl text-lux-text">{websiteSettingsName}</h1>
            {/* <p className="text-[10px] tracking-[0.2em] uppercase gold-text font-semibold">REAL ESTATE SAAS</p> */}
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((it) => (
            <Link
              key={it.to}
              href={it.to}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-all relative ${it.to === pathname
                ? "text-lux-gold"
                : "text-lux-muted hover:text-lux-gold"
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
            href={`/${companyId}/login`}
            className="flex items-center gap-2 text-sm text-lux-muted hover:text-lux-gold transition-colors"
          >
            <LogIn className="w-4 h-4" />
            تسجيل الدخول
          </Link>
          <Button variant="outline" className="gold-border text-[hsl(40_70%_60%)] hover:text-white hover:bg-[hsl(40_70%_55%/0.1)] font-semibold">
            <Link href={`/${companyId}/signup`}>إنشاء حساب</Link>
          </Button>

        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden cursor-pointer w-10 h-10 rounded-lg border gold-border text-lux-text flex items-center justify-center"
          aria-label="القائمة"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-lux-bg border-t border-lux-border/20">
          <div className="container mx-auto py-4 flex flex-col gap-1">
            {navItems.map((it) => (
              <Link
                key={it.to}
                href={it.to}
                // end={it.to === "/"}
                className={
                  `px-4 py-3 rounded-lg text-sm font-medium ${it.to === pathname
                    ? "bg-lux-gold/10 text-lux-gold"
                    : "text-lux-muted"
                  }`
                }
              >
                {it.label}
              </Link>
            ))}
            <Button className="gold-gradient mx-auto text-lux-text-dark mt-2 font-semibold">
              <Link href="/signup">ابدأ تجربتك المجانية</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default SiteNavbar;
