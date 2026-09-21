import { useState, useRef, useEffect } from "react";
import { User, Settings, Building2, LogOut, ChevronDown, Users } from "lucide-react";
import { toast } from "sonner";

const UserMenu = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
  //   document.addEventListener("mousedown", h);
  //   return () => document.removeEventListener("mousedown", h);
  // }, []);

  // if (!user) return null;
  // const active = user.activeCompanyId ? getCompany(user.activeCompanyId) : null;
  // const myCompanies = companies.filter((c) => user.companyIds.includes(c.id));

  return (
    <div className="relative">
      dsafdsfsafhdnbasshjkasdsadjh
      {/* <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 bg-card border border-border rounded-xl px-3 py-2 hover:bg-muted transition-colors"
      >
        <div className="w-8 h-8 rounded-lg stat-gradient-blue flex items-center justify-center text-primary-foreground font-heading font-bold text-sm">
          {user.fullName.charAt(0)}
        </div>
        <div className="hidden sm:block text-right">
          <p className="text-sm font-medium leading-tight">{user.fullName}</p>
          <p className="text-[11px] text-muted-foreground">{active?.name ?? "بلا شركة نشطة"}</p>
        </div>
        <ChevronDown className="w-4 h-4 text-muted-foreground" />
      </button> */}

      {/* {open && (
        <div className="absolute left-0 mt-2 w-72 bg-card border border-border rounded-xl shadow-lg overflow-hidden z-50">
          <div className="p-4 border-b border-border">
            <p className="font-heading font-bold text-sm">{user.fullName}</p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>

          {myCompanies.length > 1 && (
            <div className="p-2 border-b border-border">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground px-2 pt-1 pb-1">تبديل الشركة</p>
              {myCompanies.map((c) => (
                <button
                  key={c.id}
                  onClick={() => { setActiveCompany(c.id); navigate(`/admin/${c.id}`); setOpen(false); toast.success(`تم التبديل إلى ${c.name}`); }}
                  className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-xs hover:bg-muted text-right ${c.id === user.activeCompanyId ? "text-primary font-semibold" : ""}`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span className="truncate">{c.name}</span>
                </button>
              ))}
              <button onClick={() => { navigate("/workspaces"); setOpen(false); }} className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-xs hover:bg-muted text-right text-muted-foreground">
                <Users className="w-3.5 h-3.5" />
                إدارة جميع الشركات
              </button>
            </div>
          )} */}

      {/* <div className="p-2">
            {[
              { i: User, l: "بروفايلى", to: "/account" },
              { i: Settings, l: "الإشعارات والأمان", to: "/account/notifications" },
              { i: Building2, l: "لوحة الشركة", to: active ? `/admin/${active.id}` : "/workspaces" },
            ].map((it) => (
              <button key={it.l} onClick={() => { navigate(it.to); setOpen(false); }} className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm hover:bg-muted text-right">
                <it.i className="w-4 h-4" />
                {it.l}
              </button>
            ))}
          </div>
          <div className="p-2 border-t border-border">
            <button onClick={() => { logout(); toast.success("تم تسجيل الخروج"); navigate("/"); }} className="w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm text-destructive hover:bg-destructive/10 text-right">
              <LogOut className="w-4 h-4" />
              تسجيل الخروج
            </button>
          </div> */}
      {/* </div> */}
      {/* )} */}
    </div>
  );
};

export default UserMenu;
