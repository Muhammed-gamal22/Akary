"use client";
import { ReactNode } from "react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import {
    Building2, Home, FolderKanban, LayoutGrid, Heart, Phone, Info,
    Search, LogOut, Scale,
    Book
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useCompanies } from "@/contexts/CompaniesContext";
import { useBrowse } from "@/contexts/BrowseContext";



type Props = {
    children: ReactNode;
    eyebrow?: string;
    title: string;
    subtitle?: string;
    stats?: { label: string; value: string | number }[];
    hero?: ReactNode;
};

const BrowseShell = ({ children, eyebrow, title, subtitle, stats, hero }: Props) => {
    const { user, logout } = useAuth();
    const { companyId } = useParams();
    const { getCompany } = useCompanies();
    const { favorites, compare } = useBrowse();
    const router = useRouter();
    const pathname = usePathname();
    const navItems = [
        { to: `/${companyId}/app/home`, label: "الرئيسية", icon: Home, end: true },
        { to: `/${companyId}/app/properties`, label: "العقارات", icon: Building2 },
        { to: `/${companyId}/app/reservations`, label: "الحجوزات", icon: Book },
        { to: `/${companyId}/app/projects`, label: "المشاريع", icon: FolderKanban },
        { to: `/${companyId}/app/units`, label: "الوحدات المتاحة", icon: LayoutGrid },
        { to: `/${companyId}/app/favorites`, label: "المفضلة والمقارنة", icon: Heart },
        { to: `/${companyId}/app/contact`, label: "طلب معاينة", icon: Phone },
        { to: `/${companyId}/app/about`, label: "من نحن", icon: Info },
    ];
    const company = getCompany("6abaf61e331ef806f7f3e605");

    return (
        <div dir="rtl" className="min-h-screen  bg-[hsl(220_30%_6%)] text-[hsl(40_30%_95%)] font-body">
            <div className="w-[95%] mx-auto">


                <section className="relative overflow-hidden border-b border-[hsl(40_30%_25%/0.2)]">
                    <div
                        className="absolute inset-0 opacity-[0.09]"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle at 15% 20%, hsl(40 70% 55%) 0px, transparent 42%), radial-gradient(circle at 85% 70%, hsl(35 60% 65%) 0px, transparent 42%)",
                        }}
                    />
                    <div className="container mx-auto py-12 relative">
                        <p className="text-[10px] tracking-[0.35em] uppercase gold-text font-semibold mb-3">
                            {eyebrow || company?.name || "منصة عقارى"}
                        </p>
                        <div className="flex items-end justify-between flex-wrap gap-8">
                            <div className="max-w-2xl">
                                <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4 leading-tight">{title}</h2>
                                {subtitle && <p className="text-[hsl(40_15%_75%)] text-base leading-relaxed">{subtitle}</p>}
                                {hero}
                            </div>
                            {stats && stats.length > 0 && (
                                <div className="flex gap-3 flex-wrap">
                                    {stats.map((s) => (
                                        <div key={s.label} className="lux-card rounded-2xl px-5 py-3 text-center min-w-[100px]">
                                            <p className="text-2xl font-heading font-bold gold-text">{s.value}</p>
                                            <p className="text-[11px] text-[hsl(40_15%_65%)] mt-1">{s.label}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                <main className="w-[90%] mx-auto py-10 space-y-8">{children}</main>

                <footer className="border-t border-[hsl(40_30%_25%/0.2)] mt-8">
                    <div className="w-[90%] mx-auto py-8 grid gap-6 md:grid-cols-3 text-sm text-[hsl(40_15%_70%)]">
                        <div>
                            <p className="font-heading font-bold text-[hsl(40_30%_95%)] mb-2">{company?.name}</p>
                            <p>{company?.address}</p>
                        </div>
                        <div className="space-y-1">
                            <p>الهاتف: <span dir="ltr">{company?.phone}</span></p>
                            <p>البريد: <span dir="ltr">{company?.email}</span></p>
                        </div>
                        <div className="md:text-left">
                            <p className="tracking-[0.25em] uppercase gold-text font-semibold text-xs">Luxury Real Estate</p>
                            <p className="mt-2 text-xs">© {new Date().getFullYear()} مدعوم بمنصة عقارى</p>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default BrowseShell;