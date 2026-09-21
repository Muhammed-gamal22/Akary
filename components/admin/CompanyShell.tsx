import { ReactNode } from "react";
import { Navigate, useParams, useNavigate, useLocation, Link, NavLink } from "react-router-dom";
import { useCompanies } from "@/contexts/CompaniesContext";
import {
  Building2, FolderKanban, Home, Users, UserCog, CreditCard,
  BarChart3, Settings, Bell, Search, LogOut, LayoutDashboard,
} from "lucide-react";

const tabs = [
  { icon: LayoutDashboard, label: "نظرة عامة", path: "", desc: "ملخص أداء الشركة والمؤشرات الأساسية" },
  { icon: Building2, label: "العقارات", path: "/properties", desc: "استعرض وأدر جميع عقارات شركتك بأسلوب فاخر" },
  { icon: FolderKanban, label: "المشاريع", path: "/projects", desc: "تابع مشاريعك العقارية ونسب الإنجاز" },
  { icon: Home, label: "الوحدات", path: "/units", desc: "الوحدات المتاحة والمحجوزة والمباعة" },
  { icon: Users, label: "العملاء المحتملين", path: "/leads", desc: "خط أنابيب المبيعات وإدارة الليدز" },
  { icon: UserCog, label: "المستخدمين", path: "/users", desc: "فريق شركتك والصلاحيات" },
  { icon: CreditCard, label: "الاشتراك", path: "/subscription", desc: "الباقة الحالية والفواتير" },
  { icon: BarChart3, label: "التقارير", path: "/reports", desc: "تحليلات وأداء تفصيلى" },
  { icon: Settings, label: "الإعدادات", path: "/settings", desc: "إعدادات وهوية الشركة" },
];

const CompanyShell = ({ children, subtitle }: { children: ReactNode; subtitle?: string }) => {
  const { companyId = "" } = useParams();
  const { getCompany, getData } = useCompanies();
  const navigate = useNavigate();
  const location = useLocation();
  const company = getCompany(companyId);
  if (!company) return <Navigate to="/admin" replace />;
  const base = `/admin/${companyId}`;

  const rel = location.pathname.replace(base, "") || "";
  const current = tabs.find((t) => t.path === rel) || tabs[0];
  const data = getData(companyId);

  return (
    <div dir="rtl" className="min-h-screen bg-[hsl(220_30%_6%)] text-[hsl(40_30%_95%)] font-body">
      {/* Top navbar — luxury landing style */}
      <header className="sticky top-0 z-40 bg-[hsl(220_30%_7%/0.9)] backdrop-blur-xl border-b border-[hsl(40_30%_25%/0.25)]">
        <div className="container mx-auto flex items-center justify-between h-20 gap-6">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center luxury-shadow">
              <Building2 className="w-5 h-5 text-[hsl(220_30%_10%)]" />
            </div>
            <div className="leading-tight">
              <h1 className="font-heading font-bold text-lg text-[hsl(40_30%_95%)]">{company.name}</h1>
              <p className="text-[10px] tracking-[0.2em] uppercase gold-text font-semibold">{company.plan} · {company.subscriptionStatus}</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-2 bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] rounded-full px-5 py-2.5 flex-1 max-w-md">
            <Search className="w-4 h-4 text-[hsl(40_15%_65%)]" />
            <input placeholder="ابحث فى العقارات، المشاريع، العملاء..." className="bg-transparent text-sm outline-none w-full placeholder:text-[hsl(40_10%_55%)] text-[hsl(40_30%_95%)]" />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button className="w-11 h-11 rounded-full bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] flex items-center justify-center hover:border-[hsl(40_65%_55%/0.5)] transition-colors">
              <Bell className="w-5 h-5 text-[hsl(40_15%_75%)]" />
            </button>
            <button
              onClick={() => navigate("/admin")}
              className="hidden sm:flex items-center gap-2 px-4 h-11 rounded-full gold-gradient text-[hsl(220_30%_10%)] text-sm font-semibold hover:opacity-90"
            >
              <LogOut className="w-4 h-4" /> تغيير الشركة
            </button>
          </div>
        </div>

        {/* Tabs */}
        <nav className="border-t border-[hsl(40_30%_25%/0.2)]">
          <div className="container mx-auto flex items-center gap-1 overflow-x-auto no-scrollbar">
            {tabs.map((t) => {
              const path = base + t.path;
              const isActive = location.pathname === path || (t.path === "" && location.pathname === base);
              return (
                <NavLink
                  key={t.label}
                  to={path}
                  end={t.path === ""}
                  className={`relative flex items-center gap-2 px-4 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive ? "text-[hsl(40_70%_60%)]" : "text-[hsl(40_15%_75%)] hover:text-[hsl(40_70%_60%)]"
                  }`}
                >
                  <t.icon className="w-4 h-4" />
                  {t.label}
                  {isActive && <span className="absolute bottom-0 inset-x-3 h-0.5 gold-gradient rounded-full" />}
                </NavLink>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Hero header for the current section */}
      <section className="relative overflow-hidden border-b border-[hsl(40_30%_25%/0.2)]">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, hsl(40 70% 55%) 0px, transparent 40%), radial-gradient(circle at 80% 60%, hsl(35 60% 65%) 0px, transparent 40%)",
          }}
        />
        <div className="container mx-auto py-10 relative">
          <p className="text-[10px] tracking-[0.35em] uppercase gold-text font-semibold mb-3">
            {company.name} · لوحة الإدارة
          </p>
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-[hsl(40_30%_95%)] mb-3">
                {current.label}
              </h2>
              <p className="text-[hsl(40_15%_75%)] text-base max-w-xl">
                {subtitle || current.desc}
              </p>
            </div>
            <div className="flex gap-3">
              {[
                { label: "عقار", value: data.properties.length },
                { label: "مشروع", value: data.projects.length },
                { label: "وحدة", value: data.units.length },
                { label: "ليد", value: data.leads.length },
              ].map((s) => (
                <div
                  key={s.label}
                  className="lux-card rounded-2xl px-5 py-3 text-center min-w-[92px]"
                >
                  <p className="text-2xl font-heading font-bold gold-text">{s.value}</p>
                  <p className="text-[11px] text-[hsl(40_15%_65%)] mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content on light surface for readability of existing cards */}
      <main className="bg-[hsl(220_20%_97%)] text-foreground min-h-[60vh]">
        <div className="container mx-auto py-10">{children}</div>
      </main>

      {/* Luxury footer strip */}
      <footer className="bg-[hsl(220_30%_6%)] border-t border-[hsl(40_30%_25%/0.2)]">
        <div className="container mx-auto py-6 flex items-center justify-between flex-wrap gap-3 text-xs text-[hsl(40_15%_65%)]">
          <p>© {new Date().getFullYear()} {company.name} — مدعوم بمنصة عقارى</p>
          <p className="tracking-[0.25em] uppercase gold-text font-semibold">Luxury Real Estate SaaS</p>
        </div>
      </footer>
    </div>
  );
};

export default CompanyShell;
