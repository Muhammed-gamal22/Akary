import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { CreditCard, Lock, ShieldCheck, CheckCircle2, ArrowLeft, Wallet, Landmark } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import BrowseShell from "@/components/app/BrowseShell";
import { fmtPrice, useActiveCompany } from "@/components/app/browseUi";

const inputCls =
  "w-full h-11 rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] px-4 text-sm text-[hsl(40_30%_95%)] placeholder:text-[hsl(40_10%_50%)] outline-none focus:border-[hsl(40_65%_55%/0.6)]";

const methods = [
  { id: "mada", label: "مدى", desc: "بطاقة بنكية سعودية", icon: CreditCard },
  { id: "visa", label: "Visa / Mastercard", desc: "بطاقة ائتمانية", icon: CreditCard },
  { id: "applepay", label: "Apple Pay", desc: "دفع سريع بلمسة", icon: Wallet },
  { id: "transfer", label: "تحويل بنكى", desc: "سداد / حوالة", icon: Landmark },
];

const BrowseCheckout = () => {
  const { propertyId = "" } = useParams();
  const { company, data } = useActiveCompany();
  const [method, setMethod] = useState("mada");
  const [depositPct, setDepositPct] = useState(5);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [card, setCard] = useState({ name: "", number: "", exp: "", cvc: "" });

  const p = data.properties.find((x) => x.id === propertyId);
  if (!p) return <Navigate to="/app/properties" replace />;

  const amounts = useMemo(() => {
    const deposit = Math.round((p.price * depositPct) / 100);
    const fee = Math.round(deposit * 0.015);
    const vat = Math.round(fee * 0.15);
    return { deposit, fee, vat, total: deposit + fee + vat };
  }, [p.price, depositPct]);

  const pay = (e: React.FormEvent) => {
    e.preventDefault();
    if (method !== "applepay" && method !== "transfer") {
      if (!card.name || card.number.replace(/\s/g, "").length < 12 || !card.exp || card.cvc.length < 3) {
        toast({ title: "بيانات البطاقة غير مكتملة", description: "تأكد من الاسم والرقم وتاريخ الانتهاء والرمز.", variant: "destructive" });
        return;
      }
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      toast({ title: "تم تأكيد الحجز", description: "استلمنا عربون الحجز وسيتواصل معك الفريق." });
    }, 1600);
  };

  return (
    <BrowseShell
      eyebrow={`${company?.name} · حجز عقار`}
      title="بوابة الدفع"
      subtitle={`دفع عربون حجز ${p.title} — ${p.location}`}
      stats={[
        { label: "قيمة العقار", value: fmtPrice(p.price) },
        { label: `عربون ${depositPct}%`, value: fmtPrice(amounts.deposit) },
        { label: "الإجمالى", value: fmtPrice(amounts.total) },
      ]}
    >
      <Link to={`/app/properties/${p.id}`} className="inline-flex items-center gap-1 text-xs text-[hsl(40_70%_60%)] hover:underline">
        <ArrowLeft className="w-3.5 h-3.5" /> رجوع لتفاصيل العقار
      </Link>

      {done ? (
        <div className="lux-card rounded-2xl p-10 text-center max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full gold-gradient mx-auto flex items-center justify-center mb-5">
            <CheckCircle2 className="w-8 h-8 text-[hsl(220_30%_10%)]" />
          </div>
          <h3 className="font-heading font-bold text-2xl text-[hsl(40_30%_95%)] mb-2">تم تأكيد الحجز</h3>
          <p className="text-sm text-[hsl(40_15%_75%)] mb-6">
            دفعت {fmtPrice(amounts.total)} ر.س كعربون حجز لـ {p.title}. رقم العملية{" "}
            <span className="gold-text font-semibold">#{Math.random().toString(36).slice(2, 8).toUpperCase()}</span>
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/app/properties" className="h-11 px-6 rounded-xl gold-gradient text-[hsl(220_30%_10%)] font-semibold flex items-center hover:opacity-90">
              تصفح عقارات أخرى
            </Link>
            <Link to={`/app/properties/${p.id}`} className="h-11 px-6 rounded-xl border border-[hsl(40_30%_25%/0.4)] text-[hsl(40_20%_85%)] flex items-center hover:border-[hsl(40_65%_55%/0.6)]">
              تفاصيل العقار
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <form onSubmit={pay} className="lg:col-span-2 space-y-6">
            {/* Deposit */}
            <div className="lux-card rounded-2xl p-6">
              <h3 className="font-heading font-bold text-lg mb-4 text-[hsl(40_30%_95%)]">قيمة العربون</h3>
              <div className="flex flex-wrap gap-3">
                {[5, 10, 15, 20].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setDepositPct(v)}
                    className={`h-11 px-5 rounded-xl text-sm font-semibold border transition ${
                      depositPct === v
                        ? "gold-gradient border-transparent text-[hsl(220_30%_10%)]"
                        : "border-[hsl(40_30%_25%/0.4)] text-[hsl(40_20%_85%)] hover:border-[hsl(40_65%_55%/0.6)]"
                    }`}
                  >
                    {v}% · {fmtPrice(Math.round((p.price * v) / 100))}
                  </button>
                ))}
              </div>
            </div>

            {/* Methods */}
            <div className="lux-card rounded-2xl p-6">
              <h3 className="font-heading font-bold text-lg mb-4 text-[hsl(40_30%_95%)]">طريقة الدفع</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {methods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={`text-right rounded-xl p-4 border flex items-center gap-3 transition ${
                      method === m.id
                        ? "border-[hsl(40_65%_55%/0.7)] bg-[hsl(40_65%_55%/0.08)]"
                        : "border-[hsl(40_30%_25%/0.3)] bg-[hsl(220_25%_10%)] hover:border-[hsl(40_65%_55%/0.4)]"
                    }`}
                  >
                    <m.icon className="w-5 h-5 text-[hsl(40_70%_60%)]" />
                    <span>
                      <span className="block text-sm font-semibold text-[hsl(40_30%_95%)]">{m.label}</span>
                      <span className="block text-[11px] text-[hsl(40_15%_65%)]">{m.desc}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Card details */}
            <div className="lux-card rounded-2xl p-6">
              <h3 className="font-heading font-bold text-lg mb-1 text-[hsl(40_30%_95%)]">
                {method === "transfer" ? "بيانات التحويل" : method === "applepay" ? "الدفع عبر Apple Pay" : "بيانات البطاقة"}
              </h3>
              <p className="text-xs text-[hsl(40_15%_65%)] mb-5 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" /> اتصال مشفر — بياناتك محمية
              </p>

              {method === "transfer" ? (
                <div className="space-y-3 text-sm text-[hsl(40_20%_85%)]">
                  <div className="rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] p-4 flex justify-between">
                    <span className="text-[hsl(40_15%_65%)]">اسم المستفيد</span><span>{company?.name}</span>
                  </div>
                  <div className="rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] p-4 flex justify-between">
                    <span className="text-[hsl(40_15%_65%)]">رقم الآيبان</span><span dir="ltr">SA03 8000 0000 6080 1016 7519</span>
                  </div>
                  <input placeholder="رقم عملية التحويل" className={inputCls} value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value })} />
                </div>
              ) : method === "applepay" ? (
                <p className="text-sm text-[hsl(40_15%_75%)]">اضغط "ادفع الآن" لتأكيد الدفع عبر Apple Pay على جهازك.</p>
              ) : (
                <div className="space-y-3">
                  <input placeholder="الاسم على البطاقة" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} className={inputCls} />
                  <input
                    dir="ltr"
                    inputMode="numeric"
                    placeholder="0000 0000 0000 0000"
                    value={card.number}
                    onChange={(e) =>
                      setCard({ ...card, number: e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim() })
                    }
                    className={inputCls}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      dir="ltr"
                      placeholder="MM/YY"
                      value={card.exp}
                      onChange={(e) => {
                        const v = e.target.value.replace(/\D/g, "").slice(0, 4);
                        setCard({ ...card, exp: v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v });
                      }}
                      className={inputCls}
                    />
                    <input
                      dir="ltr"
                      placeholder="CVC"
                      value={card.cvc}
                      onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                      className={inputCls}
                    />
                  </div>
                </div>
              )}
            </div>
          </form>

          {/* Summary */}
          <aside>
            <div className="lux-card rounded-2xl p-6 sticky top-28 space-y-4">
              <div className="flex gap-3">
                <img src={p.image} alt={p.title} className="w-20 h-20 rounded-xl object-cover" />
                <div>
                  <p className="text-sm font-semibold text-[hsl(40_30%_95%)]">{p.title}</p>
                  <p className="text-[11px] text-[hsl(40_15%_65%)] mt-1">{p.location}</p>
                  <p className="text-[11px] text-[hsl(40_15%_65%)]">{p.area} م² · {p.type}</p>
                </div>
              </div>

              <div className="h-px bg-[hsl(40_30%_25%/0.3)]" />

              <div className="space-y-2 text-sm">
                {[
                  { l: `عربون الحجز (${depositPct}%)`, v: amounts.deposit },
                  { l: "رسوم الخدمة", v: amounts.fee },
                  { l: "ضريبة القيمة المضافة", v: amounts.vat },
                ].map((r) => (
                  <div key={r.l} className="flex justify-between text-[hsl(40_15%_75%)]">
                    <span>{r.l}</span><span>{fmtPrice(r.v)} ر.س</span>
                  </div>
                ))}
              </div>

              <div className="h-px bg-[hsl(40_30%_25%/0.3)]" />

              <div className="flex justify-between items-center">
                <span className="text-sm text-[hsl(40_20%_85%)]">الإجمالى</span>
                <span className="text-2xl font-heading font-bold gold-text">{fmtPrice(amounts.total)} <span className="text-xs font-normal text-[hsl(40_15%_65%)]">ر.س</span></span>
              </div>

              <button
                onClick={pay}
                disabled={loading}
                className="w-full h-12 rounded-xl gold-gradient text-[hsl(220_30%_10%)] font-semibold hover:opacity-90 disabled:opacity-60"
              >
                {loading ? "جارٍ معالجة الدفع..." : "ادفع الآن"}
              </button>

              <p className="text-[11px] text-[hsl(40_15%_60%)] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" /> العربون قابل للاسترداد خلال ٧٢ ساعة
              </p>
            </div>
          </aside>
        </div>
      )}
    </BrowseShell>
  );
};

export default BrowseCheckout;
