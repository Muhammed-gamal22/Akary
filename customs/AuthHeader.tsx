"use client";
import { usePathname } from 'next/navigation';
import { Book, Building2, CalendarCheck2, FolderKanban, Heart, Home, Info, LayoutGrid, LogOut, Phone, Scale } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const AuthHeader = ({ companyId }: { companyId: string }) => {
    const pathname = usePathname();

    const [loggingOut, setLoggingOut] = useState(false);

    const handleLogout = async () => {
        setLoggingOut(true);
        try {
            await fetch("/api/logout", { method: "POST" });
        } finally {
            // hard redirect عشان الـ middleware يشوف إن الـ cookie اتمسحت
            window.location.href = `/${companyId}/login`;
        }
    };
    const navItems = [
        { to: `/${companyId}/app/home`, label: "الرئيسية", icon: Home, end: true },
        { to: `/${companyId}/app/properties`, label: "العقارات", icon: Building2 },
        { to: `/${companyId}/app/projects`, label: "المشاريع", icon: FolderKanban },
        { to: `/${companyId}/app/units`, label: "الوحدات المتاحة", icon: LayoutGrid },
        { to: `/${companyId}/app/bookings`, label: "حجوزاتي", icon: CalendarCheck2 },
        { to: `/${companyId}/app/favorites`, label: "المفضلة والمقارنة", icon: Heart },
        { to: `/${companyId}/app/contact`, label: "طلب معاينة", icon: Phone },
        { to: `/${companyId}/app/about`, label: "من نحن", icon: Info },
    ];
    return (
        <header className="sticky top-0 z-40 bg-[hsl(220_30%_7%/0.92)] backdrop-blur-xl border-b border-[hsl(40_30%_25%/0.25)]">
            <div className="container mx-auto flex items-center justify-between h-20 gap-6">
                <Link href={`/${companyId}/app/home`} className="flex items-center gap-3 shrink-0">
                    <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center luxury-shadow">
                        <Building2 className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                    </div>
                    <div className="leading-tight">
                        <h1 className="font-heading text-white font-bold text-lg">
                            منصة عقارى
                        </h1>
                        <p className="text-[10px] tracking-[0.2em] uppercase gold-text font-semibold">
                            معرض العقارات
                        </p>
                    </div>
                </Link>

                {/* <Link
                    href={`/${companyId}/app/properties`}
                    className="hidden md:flex items-center gap-2 bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] rounded-full px-5 py-2.5 flex-1 max-w-md text-sm text-[hsl(40_10%_55%)] hover:border-[hsl(40_65%_55%/0.5)] transition-colors"
                >
                    <Search className="w-4 h-4 text-[hsl(40_15%_65%)]" />
                    ابحث عن عقار، مشروع، أو وحدة...
                </Link> */}

                <div className="flex items-center gap-2 shrink-0">
                    <Link
                        href={`/${companyId}/app/favorites`}
                        className="relative w-11 h-11 rounded-full bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] flex items-center justify-center hover:border-[hsl(40_65%_55%/0.5)] transition-colors"
                        aria-label="المفضلة"
                    >
                        <Heart className="w-5 h-5 text-[hsl(40_15%_75%)]" />
                        {/* {favorites.length > 0 && (
                            <span className="absolute -top-1 -left-1 min-w-5 h-5 px-1 rounded-full gold-gradient text-[10px] font-bold text-[hsl(220_30%_10%)] flex items-center justify-center">
                                {favorites.length}
                            </span>
                        )} */}
                    </Link>
                    <Link
                        href={`/${companyId}/app/favorites`}
                        className="relative w-11 h-11 rounded-full bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] flex items-center justify-center hover:border-[hsl(40_65%_55%/0.5)] transition-colors"
                        aria-label="المقارنة"
                    >
                        <Scale className="w-5 h-5 text-[hsl(40_15%_75%)]" />
                        {/* {compare.length > 0 && (
                            <span className="absolute -top-1 -left-1 min-w-5 h-5 px-1 rounded-full gold-gradient text-[10px] font-bold text-[hsl(220_30%_10%)] flex items-center justify-center">
                                {compare.length}
                            </span>
                        )} */}
                    </Link>
                    <Link
                        href={`/${companyId}/app/contact`}
                        className="hidden lg:flex items-center gap-2 px-4 h-11 rounded-full border border-[hsl(40_30%_25%/0.4)] text-sm text-[hsl(40_15%_80%)] hover:border-[hsl(40_65%_55%/0.6)]"
                    >
                        طلب معاينة
                    </Link>

                    <button
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="w-11 h-11 rounded-full gold-gradient flex items-center justify-center text-[hsl(220_30%_10%)] hover:opacity-90 disabled:opacity-60 transition-opacity"
                        aria-label="خروج"
                    >
                        <LogOut className={`w-4 h-4 ${loggingOut ? "animate-spin" : ""}`} />
                    </button>
                </div>
            </div>

            <nav className="border-t mt-10 border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto flex items-center gap-1 overflow-x-auto no-scrollbar">
                    {navItems.map((t) => (
                        <Link
                            key={t.to}
                            href={t.to}
                            className={`relative flex items-center gap-2 px-4 py-4 text-sm font-medium whitespace-nowrap transition-colors ${pathname === t.to ? "text-[hsl(40_70%_60%)]" : "text-[hsl(40_15%_75%)] hover:text-[hsl(40_70%_60%)]"
                                }`
                            }
                        >
                            <>
                                <t.icon className="w-4 h-4" />
                                {t.label}
                                {pathname === t.to && <span className="absolute bottom-0 inset-x-3 h-0.5 gold-gradient rounded-full" />}
                            </>

                        </Link>
                    ))}
                </div>
            </nav>
        </header>
    )
}

export default AuthHeader