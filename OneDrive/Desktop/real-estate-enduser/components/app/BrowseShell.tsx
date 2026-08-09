import { ReactNode } from "react";
import { Link, NavLink, Navigate, useNavigate } from "react-router-dom";
import {
  Building2, Home, FolderKanban, LayoutGrid, Heart, Phone, Info,
  Search, LogOut, Scale,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useCompanies } from "@/contexts/CompaniesContext";
import { useBrowse } from "@/contexts/BrowseContext";

export const navItems = [
  { to: "/app", label: "الرئيسية", icon: Home, end: true },
  { to: "/app/properties", label: "العقارات", icon: Building2 },
  { to: "/app/projects", label: "المشاريع", icon: FolderKanban },
  { to: "/app/units", label: "الوحدات المتاحة", icon: LayoutGrid },
  { to: "/app/favorites", label: "المفضلة والمقارنة", icon: Heart },
  { to: "/app/contact", label: "طلب معاينة", icon: Phone },
  { to: "/app/about", label: "من نحن", icon: Info },
];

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
  const { getCompany } = useCompanies();
  const { favorites, compare } = useBrowse();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/login" replace />;
  const company = getCompany(user.activeCompanyId || "");

  return (
    <div dir="rtl" className="min-h-screen bg-[hsl(220_30%_6%)] text-[hsl(40_30%_95%)] font-body">
      <header className="sticky top-0 z-40 bg-[hsl(220_30%_7%/0.92)] backdrop-blur-xl border-b border-[hsl(40_30%_25%/0.25)]">
        <div className="container mx-auto flex items-center justify-between h-20 gap-6">
          <Link to="/app" className="flex items-center gap-3 shrink-0">
            <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center luxury-shadow">
              <Building2 className="w-5 h-5 text-[hsl(220_30%_10%)]" />
            </div>
            <div className="leading-tight">
              <h1 className="font-heading font-bold text-lg">{company?.name ?? "منصة عقارى"}</h1>
              <p className="text-[10px] tracking-[0.2em] uppercase gold-text font-semibold">معرض العقارات</p>
            </div>
          </Link>

          <NavLink
            to="/app/properties"
            className="hidden md:flex items-center gap-2 bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] rounded-full px-5 py-2.5 flex-1 max-w-md text-sm text-[hsl(40_10%_55%)] hover:border-[hsl(40_65%_55%/0.5)] transition-colors"
          >
            <Search className="w-4 h-4 text-[hsl(40_15%_65%)]" />
            ابحث عن عقار، مشروع، أو وحدة...
          </NavLink>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/app/favorites"
              className="relative w-11 h-11 rounded-full bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] flex items-center justify-center hover:border-[hsl(40_65%_55%/0.5)] transition-colors"
              aria-label="المفضلة"
            >
              <Heart className="w-5 h-5 text-[hsl(40_15%_75%)]" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -left-1 min-w-5 h-5 px-1 rounded-full gold-gradient text-[10px] font-bold text-[hsl(220_30%_10%)] flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>
            <Link
              to="/app/favorites"
              className="relative w-11 h-11 rounded-full bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] flex items-center justify-center hover:border-[hsl(40_65%_55%/0.5)] transition-colors"
              aria-label="المقارنة"
            >
              <Scale className="w-5 h-5 text-[hsl(40_15%_75%)]" />
              {compare.length > 0 && (
                <span className="absolute -top-1 -left-1 min-w-5 h-5 px-1 rounded-full gold-gradient text-[10px] font-bold text-[hsl(220_30%_10%)] flex items-center justify-center">
                  {compare.length}
                </span>
              )}
            </Link>
            <Link
              to="/app/contact"
              className="hidden lg:flex items-center gap-2 px-4 h-11 rounded-full border border-[hsl(40_30%_25%/0.4)] text-sm text-[hsl(40_15%_80%)] hover:border-[hsl(40_65%_55%/0.6)]"
            >
              طلب معاينة
            </Link>

            <button
              onClick={() => { logout(); navigate("/login"); }}
              className="w-11 h-11 rounded-full gold-gradient flex items-center justify-center text-[hsl(220_30%_10%)] hover:opacity-90"
              aria-label="خروج"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        <nav className="border-t border-[hsl(40_30%_25%/0.2)]">
          <div className="container mx-auto flex items-center gap-1 overflow-x-auto no-scrollbar">
            {navItems.map((t) => (
              <NavLink
                key={t.to}
                to={t.to}
                end={t.end}
                className={({ isActive }) =>
                  `relative flex items-center gap-2 px-4 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive ? "text-[hsl(40_70%_60%)]" : "text-[hsl(40_15%_75%)] hover:text-[hsl(40_70%_60%)]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <t.icon className="w-4 h-4" />
                    {t.label}
                    {isActive && <span className="absolute bottom-0 inset-x-3 h-0.5 gold-gradient rounded-full" />}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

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

      <main className="container mx-auto py-10 space-y-8">{children}</main>

      <footer className="border-t border-[hsl(40_30%_25%/0.2)] mt-8">
        <div className="container mx-auto py-8 grid gap-6 md:grid-cols-3 text-sm text-[hsl(40_15%_70%)]">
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
  );
};

export default BrowseShell;
