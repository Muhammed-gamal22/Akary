import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCompanies } from "@/contexts/CompaniesContext";
import { Building2, ArrowLeft, CheckCircle2, Plus, LogOut } from "lucide-react";
import { toast } from "sonner";

const Workspaces = () => {
  const { user, setActiveCompany, logout } = useAuth();
  const { companies, getData } = useCompanies();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/login" replace />;
  const mine = companies.filter((c) => user.companyIds.includes(c.id));

  const pick = (id: string, name: string) => {
    setActiveCompany(id);
    toast.success(`تم التبديل إلى ${name}`);
    navigate("/app");
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[hsl(220_30%_7%)] text-[hsl(40_30%_95%)] font-body">
      <header className="sticky top-0 z-40 bg-[hsl(220_30%_7%/0.9)] backdrop-blur-xl border-b border-[hsl(40_30%_25%/0.25)]">
        <div className="container mx-auto flex items-center justify-between h-20 gap-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center luxury-shadow">
              <Building2 className="w-5 h-5 text-[hsl(220_30%_10%)]" />
            </div>
            <div className="leading-tight">
              <h1 className="font-heading font-bold text-lg">عقارى</h1>
              <p className="text-[10px] tracking-[0.2em] uppercase gold-text font-semibold">REAL ESTATE SAAS</p>
            </div>
          </Link>
          <button
            onClick={() => { logout(); navigate("/"); }}
            className="flex items-center gap-2 px-4 h-11 rounded-full bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] text-sm hover:border-[hsl(40_65%_55%/0.5)]"
          >
            <LogOut className="w-4 h-4" /> خروج
          </button>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-[hsl(40_30%_25%/0.2)]">
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, hsl(40 70% 55%) 0px, transparent 40%), radial-gradient(circle at 80% 60%, hsl(35 60% 65%) 0px, transparent 40%)" }} />
        <div className="container mx-auto py-12 relative">
          <p className="text-[10px] tracking-[0.35em] uppercase gold-text font-semibold mb-3">مساحات العمل</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-3">أهلاً {user.fullName}</h2>
          <p className="text-[hsl(40_15%_75%)] text-base max-w-xl">اختر الشركة التى تريد العمل عليها الآن.</p>
        </div>
      </section>

      <main className="container mx-auto py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mine.map((c) => {
            const data = getData(c.id);
            const isActive = c.id === user.activeCompanyId;
            return (
              <button
                key={c.id}
                onClick={() => pick(c.id, c.name)}
                className={`text-right lux-card rounded-2xl p-6 hover:luxury-shadow transition-all ${isActive ? "border-[hsl(40_65%_55%/0.6)]" : ""}`}
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-[hsl(220_30%_10%)]" />
                  </div>
                  {isActive && <CheckCircle2 className="w-5 h-5 text-[hsl(40_70%_60%)]" />}
                </div>
                <h3 className="font-heading font-bold text-xl mb-1 text-[hsl(40_30%_95%)]">{c.name}</h3>
                <p className="text-xs gold-text font-semibold uppercase tracking-widest mb-5">{c.plan} · {c.subscriptionStatus}</p>
                <div className="grid grid-cols-3 gap-2 text-center pt-4 border-t border-[hsl(40_30%_25%/0.25)]">
                  <div><p className="font-heading font-bold text-lg gold-text">{data.properties.length}</p><p className="text-[11px] text-[hsl(40_15%_65%)]">عقار</p></div>
                  <div><p className="font-heading font-bold text-lg gold-text">{data.leads.length}</p><p className="text-[11px] text-[hsl(40_15%_65%)]">ليد</p></div>
                  <div><p className="font-heading font-bold text-lg gold-text">{data.users.length}</p><p className="text-[11px] text-[hsl(40_15%_65%)]">فريق</p></div>
                </div>
                <p className="mt-5 flex items-center justify-end text-xs gold-text gap-1 font-semibold">
                  الدخول <ArrowLeft className="w-3 h-3" />
                </p>
              </button>
            );
          })}

          <button
            onClick={() => navigate("/onboarding")}
            className="lux-card rounded-2xl p-6 border-dashed hover:border-[hsl(40_65%_55%/0.6)] transition-all flex flex-col items-center justify-center gap-3 min-h-[260px] text-[hsl(40_15%_65%)] hover:gold-text"
          >
            <Plus className="w-10 h-10" />
            <p className="font-heading font-semibold">إضافة شركة جديدة</p>
          </button>
        </div>
      </main>
    </div>
  );
};

export default Workspaces;
