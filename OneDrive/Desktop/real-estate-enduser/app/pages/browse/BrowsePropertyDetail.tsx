import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  MapPin, Bed, Bath, Maximize, Heart, Scale, Share2, Phone, MessageCircle,
  CheckCircle2, Building2, ArrowLeft, CreditCard,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import BrowseShell from "@/components/app/BrowseShell";
import { PropertyCard, StatusBadge, fmtPrice, useActiveCompany } from "@/components/app/browseUi";
import { useBrowse } from "@/contexts/BrowseContext";
import { useCompanies } from "@/contexts/CompaniesContext";

const features = ["مصعد خاص", "موقف سيارات", "أمن وحراسة 24/7", "مسبح", "نادى رياضى", "حديقة خاصة", "تشطيب فاخر", "نظام منزل ذكى"];

const BrowsePropertyDetail = () => {
  const { propertyId = "" } = useParams();
  const { companyId, company, data } = useActiveCompany();
  const { isFavorite, toggleFavorite, inCompare, toggleCompare, addRequest } = useBrowse();
  const { addItem } = useCompanies();
  const [form, setForm] = useState({ name: "", phone: "", email: "", date: "", time: "", message: "" });

  const p = data.properties.find((x) => x.id === propertyId);
  if (!p) return <Navigate to="/app/properties" replace />;

  const similar = data.properties.filter((x) => x.id !== p.id && x.type === p.type).slice(0, 3);
  const fav = isFavorite(p.id);
  const cmp = inCompare(p.id);
  const inputCls =
    "w-full h-11 rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] px-4 text-sm text-[hsl(40_30%_95%)] placeholder:text-[hsl(40_10%_50%)] outline-none focus:border-[hsl(40_65%_55%/0.6)]";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast({ title: "بيانات ناقصة", description: "الاسم ورقم الجوال مطلوبان.", variant: "destructive" });
      return;
    }
    addRequest({ kind: "عقار", targetId: p.id, targetTitle: p.title, ...form });
    addItem(companyId, "leads", {
      id: Math.random().toString(36).slice(2, 10),
      name: form.name,
      phone: form.phone,
      email: form.email,
      property: p.title,
      source: "معرض العقارات",
      stage: "جديد",
      date: new Date().toISOString().slice(0, 10),
      notes: `طلب معاينة ${form.date} ${form.time} — ${form.message}`,
    });
    setForm({ name: "", phone: "", email: "", date: "", time: "", message: "" });
    toast({ title: "تم إرسال الطلب", description: "سيتواصل معك فريق المبيعات قريباً." });
  };

  return (
    <BrowseShell
      eyebrow={`${company?.name} · ${p.type}`}
      title={p.title}
      subtitle={`${p.location} — ${p.area} م² · ${p.beds} غرف · ${p.baths} حمام`}
      stats={[
        { label: "ر.س", value: fmtPrice(p.price) },
        { label: "م²", value: p.area },
        { label: "سعر المتر", value: Math.round(p.price / Math.max(p.area, 1)).toLocaleString("ar-SA") },
      ]}
    >
      <Link to="/app/properties" className="inline-flex items-center gap-1 text-xs text-[hsl(40_70%_60%)] hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" /> رجوع لكل العقارات
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Gallery */}
          <div className="lux-card rounded-2xl overflow-hidden">
            <div className="relative h-[380px]">
              <img src={p.image} alt={`${p.title} - ${p.location}`} className="w-full h-full object-cover" />
              <div className="absolute top-5 right-5 flex gap-2"><StatusBadge status={p.status} /></div>
              <div className="absolute top-5 left-5 flex gap-2">
                <button
                  onClick={() => toggleFavorite(p.id)}
                  className={`w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center ${fav ? "bg-red-500/25 border-red-500/50 text-red-300" : "bg-[hsl(220_30%_8%/0.6)] border-[hsl(40_30%_25%/0.4)] text-[hsl(40_20%_85%)]"}`}
                  aria-label="مفضلة"
                >
                  <Heart className={`w-4 h-4 ${fav ? "fill-current" : ""}`} />
                </button>
                <button
                  onClick={() => toggleCompare(p.id)}
                  className={`w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center ${cmp ? "gold-gradient border-transparent text-[hsl(220_30%_10%)]" : "bg-[hsl(220_30%_8%/0.6)] border-[hsl(40_30%_25%/0.4)] text-[hsl(40_20%_85%)]"}`}
                  aria-label="مقارنة"
                >
                  <Scale className="w-4 h-4" />
                </button>
                <button
                  onClick={() => { navigator.clipboard?.writeText(window.location.href); toast({ title: "تم نسخ الرابط" }); }}
                  className="w-10 h-10 rounded-full bg-[hsl(220_30%_8%/0.6)] backdrop-blur-md border border-[hsl(40_30%_25%/0.4)] text-[hsl(40_20%_85%)] flex items-center justify-center"
                  aria-label="مشاركة"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 p-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-20 rounded-lg overflow-hidden opacity-70 hover:opacity-100 transition">
                  <img src={p.image} alt={`${p.title} صورة ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Specs */}
          <div className="lux-card rounded-2xl p-6">
            <h3 className="font-heading font-bold text-lg mb-5 text-[hsl(40_30%_95%)]">المواصفات</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Maximize, label: "المساحة", value: `${p.area} م²` },
                { icon: Bed, label: "غرف النوم", value: p.beds || "—" },
                { icon: Bath, label: "الحمامات", value: p.baths || "—" },
                { icon: Building2, label: "النوع", value: p.type },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.25)] p-4">
                  <s.icon className="w-4 h-4 text-[hsl(40_70%_60%)] mb-2" />
                  <p className="text-sm font-semibold text-[hsl(40_30%_95%)]">{s.value}</p>
                  <p className="text-[11px] text-[hsl(40_15%_65%)] mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Description + features */}
          <div className="lux-card rounded-2xl p-6">
            <h3 className="font-heading font-bold text-lg mb-3 text-[hsl(40_30%_95%)]">الوصف</h3>
            <p className="text-sm text-[hsl(40_15%_75%)] leading-relaxed mb-6">
              {p.title} فى {p.location}، بمساحة {p.area} متر مربع وتشطيب فاخر يوازن بين الأناقة والراحة. موقع
              متميز قريب من الخدمات والمرافق الحيوية، بتصميم داخلى يمنح إضاءة طبيعية واسعة وتوزيع عملى للمساحات.
            </p>
            <h4 className="font-heading font-semibold mb-3 text-[hsl(40_30%_95%)]">المميزات</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {features.map((f) => (
                <span key={f} className="flex items-center gap-2 text-xs text-[hsl(40_15%_75%)]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{f}
                </span>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="lux-card rounded-2xl p-6">
            <h3 className="font-heading font-bold text-lg mb-4 text-[hsl(40_30%_95%)]">الموقع</h3>
            <div className="h-56 rounded-xl border border-[hsl(40_30%_25%/0.3)] flex flex-col items-center justify-center bg-[hsl(220_25%_9%)]">
              <MapPin className="w-8 h-8 text-[hsl(40_70%_60%)] mb-2" />
              <p className="text-sm text-[hsl(40_20%_85%)]">{p.location}</p>
              <p className="text-xs text-[hsl(40_15%_60%)] mt-1">خريطة تفاعلية</p>
            </div>
          </div>
        </div>

        {/* Booking sidebar */}
        <aside className="space-y-5">
          <div className="lux-card rounded-2xl p-6 sticky top-28">
            <p className="text-3xl font-heading font-bold gold-text mb-1">{fmtPrice(p.price)} <span className="text-sm text-[hsl(40_15%_65%)] font-normal">ر.س</span></p>
            <p className="text-xs text-[hsl(40_15%_65%)] mb-5">{Math.round(p.price / Math.max(p.area, 1)).toLocaleString("ar-SA")} ر.س / م²</p>

            <form onSubmit={submit} className="space-y-3">
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="الاسم الكامل" className={inputCls} />
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="رقم الجوال" className={inputCls} />
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="البريد الإلكترونى" className={inputCls} />
              <div className="grid grid-cols-2 gap-3">
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={inputCls} />
                <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className={inputCls} />
              </div>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="ملاحظات إضافية..."
                rows={3}
                className="w-full rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] p-4 text-sm text-[hsl(40_30%_95%)] placeholder:text-[hsl(40_10%_50%)] outline-none focus:border-[hsl(40_65%_55%/0.6)]"
              />
              <button type="submit" className="w-full h-12 rounded-xl gold-gradient text-[hsl(220_30%_10%)] font-semibold hover:opacity-90">
                اطلب معاينة
              </button>
            </form>

            <Link
              to={`/app/checkout/${p.id}`}
              className="mt-3 w-full h-12 rounded-xl border border-[hsl(40_65%_55%/0.5)] text-[hsl(40_70%_60%)] font-semibold flex items-center justify-center gap-2 hover:bg-[hsl(40_65%_55%/0.08)]"
            >
              <CreditCard className="w-4 h-4" /> احجز الآن بعربون
            </Link>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <a href={`tel:${company?.phone ?? ""}`} className="h-11 rounded-xl border border-[hsl(40_30%_25%/0.4)] flex items-center justify-center gap-2 text-sm text-[hsl(40_20%_85%)] hover:border-[hsl(40_65%_55%/0.6)]">
                <Phone className="w-4 h-4" /> اتصال
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`استفسار عن: ${p.title}`)}`}
                target="_blank" rel="noreferrer"
                className="h-11 rounded-xl border border-emerald-500/30 text-emerald-400 flex items-center justify-center gap-2 text-sm hover:bg-emerald-500/10"
              >
                <MessageCircle className="w-4 h-4" /> واتساب
              </a>
            </div>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section>
          <h3 className="font-heading font-bold text-xl mb-5 text-[hsl(40_30%_95%)]">عقارات مشابهة</h3>
          <div className="grid gap-5 md:grid-cols-3">
            {similar.map((s) => <PropertyCard key={s.id} p={s} />)}
          </div>
        </section>
      )}
    </BrowseShell>
  );
};

export default BrowsePropertyDetail;
