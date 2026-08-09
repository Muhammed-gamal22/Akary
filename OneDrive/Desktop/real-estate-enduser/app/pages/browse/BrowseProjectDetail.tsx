import { Navigate, Link, useParams } from "react-router-dom";
import { MapPin, CalendarDays, User, ArrowLeft, LayoutGrid, CheckCircle2, Bed, Bath, Maximize } from "lucide-react";
import BrowseShell from "@/components/app/BrowseShell";
import { StatusBadge, fmtPrice, useActiveCompany } from "@/components/app/browseUi";

const highlights = ["بوابة أمنية ذكية", "مساحات خضراء واسعة", "نادى صحى ومسبح", "مواقف مغطاة", "مسجد ومركز تجارى", "ممشى ومسارات دراجات"];

const BrowseProjectDetail = () => {
  const { projectId = "" } = useParams();
  const { company, data } = useActiveCompany();
  const pr = data.projects.find((x) => x.id === projectId);
  if (!pr) return <Navigate to="/app/projects" replace />;

  const units = data.units.filter((u) => u.project === pr.name);
  const available = Math.max(pr.units - pr.sold, 0);

  return (
    <BrowseShell
      eyebrow={`${company?.name} · مشروع`}
      title={pr.name}
      subtitle={`${pr.location} — التسليم ${pr.endDate} · مدير المشروع ${pr.manager}`}
      stats={[
        { label: "وحدة", value: pr.units },
        { label: "متاحة", value: available },
        { label: "الإنجاز", value: `${pr.progress}%` },
      ]}
    >
      <Link to="/app/projects" className="inline-flex items-center gap-1 text-xs text-[hsl(40_70%_60%)] hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" /> رجوع لكل المشاريع
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="lux-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-heading font-bold text-lg text-[hsl(40_30%_95%)]">حالة المشروع</h3>
              <StatusBadge status={pr.status} />
            </div>
            <div className="h-3 rounded-full bg-[hsl(220_25%_14%)] overflow-hidden mb-3">
              <div className="h-full gold-gradient rounded-full" style={{ width: `${pr.progress}%` }} />
            </div>
            <p className="text-xs text-[hsl(40_15%_65%)] mb-6">نسبة الإنجاز الحالية {pr.progress}%</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { icon: LayoutGrid, label: "إجمالى الوحدات", value: pr.units },
                { icon: CheckCircle2, label: "وحدات مبيعة", value: pr.sold },
                { icon: CalendarDays, label: "التسليم", value: pr.endDate },
                { icon: User, label: "المدير", value: pr.manager },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.25)] p-4">
                  <s.icon className="w-4 h-4 text-[hsl(40_70%_60%)] mb-2" />
                  <p className="text-sm font-semibold text-[hsl(40_30%_95%)]">{s.value}</p>
                  <p className="text-[11px] text-[hsl(40_15%_65%)] mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lux-card rounded-2xl p-6">
            <h3 className="font-heading font-bold text-lg mb-3 text-[hsl(40_30%_95%)]">عن المشروع</h3>
            <p className="text-sm text-[hsl(40_15%_75%)] leading-relaxed mb-6">
              {pr.name} مشروع تطويرى فى {pr.location} يضم {pr.units} وحدة سكنية بتصاميم عصرية ومساحات
              مدروسة، مع مرافق متكاملة ترفع جودة الحياة اليومية. التسليم المتوقع {pr.endDate}.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {highlights.map((h) => (
                <span key={h} className="flex items-center gap-2 text-xs text-[hsl(40_15%_75%)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{h}
                </span>
              ))}
            </div>
          </div>

          <div className="lux-card rounded-2xl p-6">
            <h3 className="font-heading font-bold text-lg mb-4 text-[hsl(40_30%_95%)]">وحدات المشروع</h3>
            {units.length === 0 ? (
              <p className="text-sm text-[hsl(40_15%_65%)] py-6 text-center">لا توجد وحدات مسجلة لهذا المشروع بعد.</p>
            ) : (
              <div className="space-y-3">
                {units.map((u) => (
                  <div key={u.id} className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.25)]">
                    <div>
                      <p className="font-semibold text-sm text-[hsl(40_30%_95%)]">{u.name} <span className="text-[hsl(40_15%_60%)] font-normal">· {u.type}</span></p>
                      <div className="flex items-center gap-3 text-[11px] text-[hsl(40_15%_65%)] mt-1.5">
                        {u.beds > 0 && <span className="flex items-center gap-1"><Bed className="w-3 h-3" />{u.beds}</span>}
                        {u.baths > 0 && <span className="flex items-center gap-1"><Bath className="w-3 h-3" />{u.baths}</span>}
                        <span className="flex items-center gap-1"><Maximize className="w-3 h-3" />{u.area} م²</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-sm gold-text font-heading font-bold">{fmtPrice(u.price)} ر.س</p>
                      <StatusBadge status={u.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-5">
          <div className="lux-card rounded-2xl p-6 sticky top-28">
            <p className="text-xs text-[hsl(40_15%_65%)] mb-1">قيمة المشروع</p>
            <p className="text-2xl font-heading font-bold gold-text mb-5">{fmtPrice(pr.budget)} ر.س</p>
            <p className="text-xs text-[hsl(40_15%_70%)] flex items-center gap-1 mb-5">
              <MapPin className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{pr.location}
            </p>
            <Link to="/app/contact" className="w-full h-12 rounded-xl gold-gradient text-[hsl(220_30%_10%)] font-semibold flex items-center justify-center hover:opacity-90">
              اطلب زيارة للمشروع
            </Link>
            <Link to="/app/units" className="w-full h-11 mt-3 rounded-xl border border-[hsl(40_30%_25%/0.4)] text-[hsl(40_20%_85%)] flex items-center justify-center text-sm hover:border-[hsl(40_65%_55%/0.6)]">
              استعرض الوحدات المتاحة
            </Link>
          </div>
        </aside>
      </div>
    </BrowseShell>
  );
};

export default BrowseProjectDetail;
