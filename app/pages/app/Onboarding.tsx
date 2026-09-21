import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Building2, Users, Home, CreditCard, Check, ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useCompanies } from "@/contexts/CompaniesContext";

const steps = [
  { i: Building2, t: "بيانات الشركة" },
  { i: Users, t: "دعوة الفريق" },
  { i: Home, t: "أول عقار" },
  { i: CreditCard, t: "اختيار الباقة" },
];

const plans = [
  { id: "أساسى" as const, price: 299, desc: "للفرق الناشئة" },
  { id: "احترافى" as const, price: 799, desc: "الأكثر شعبية", pop: true },
  { id: "مؤسسى" as const, price: 1999, desc: "للشركات الكبرى" },
];

const Onboarding = () => {
  const { user, setActiveCompany } = useAuth();
  const { addCompany, addItem, updateCompany } = useCompanies();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [company, setCompany] = useState({ name: "", email: "", phone: "", address: "", cr: "" });
  const [invites, setInvites] = useState<string[]>([""]);
  const [property, setProperty] = useState({ title: "", location: "", price: "" });
  const [plan, setPlan] = useState<"أساسى" | "احترافى" | "مؤسسى">("احترافى");

  if (!user) return <Navigate to="/login" replace />;

  const inputCls =
    "w-full bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[hsl(40_70%_60%)] placeholder:text-[hsl(40_10%_55%)]";

  const next = () => {
    if (step === 0 && !company.name.trim()) return toast.error("أدخل اسم الشركة");
    setStep((s) => Math.min(s + 1, 3));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const finish = () => {
    const id = addCompany({
      name: company.name || user.fullName + " Co.",
      email: company.email || user.email,
      phone: company.phone || user.phone,
      address: company.address,
      commercialRegister: company.cr,
      plan,
      subscriptionStatus: "تجريبى",
      renewalDate: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
    });
    if (property.title.trim()) {
      addItem(id, "properties", {
        id: "pr_" + Math.random().toString(36).slice(2, 8),
        title: property.title,
        location: property.location,
        price: Number(property.price) || 0,
        beds: 3, baths: 2, area: 150,
        type: "شقة",
        status: "متاح",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=250&fit=crop",
      });
    }
    invites.filter((e) => e.trim()).forEach((email) => {
      addItem(id, "users", {
        id: "u_" + Math.random().toString(36).slice(2, 8),
        name: email.split("@")[0],
        email,
        role: "وكيل مبيعات",
        status: "نشط",
        lastLogin: "لم يدخل بعد",
      });
    });
    setActiveCompany(id);
    updateCompany(id, {});
    toast.success("مبروك! تم إعداد شركتك بنجاح");
    navigate("/app");
  };

  return (
    <div className="min-h-screen bg-[hsl(220_30%_7%)] text-[hsl(40_30%_95%)] font-body p-6">
      <div className="max-w-3xl mx-auto pt-12">
        <div className="text-center mb-10">
          <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-2">إعداد الحساب</p>
          <h1 className="text-3xl md:text-4xl font-heading font-bold">
            هيّا نجهّز <span className="gold-text">شركتك</span>
          </h1>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center justify-between mb-10 relative">
          <div className="absolute top-5 right-0 left-0 h-px bg-[hsl(40_30%_25%/0.3)]" />
          {steps.map((s, i) => (
            <div key={i} className="relative flex flex-col items-center gap-2 z-10">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                i <= step ? "gold-gradient text-[hsl(220_30%_10%)]" : "bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] text-[hsl(40_10%_55%)]"
              }`}>
                {i < step ? <Check className="w-5 h-5" /> : <s.i className="w-5 h-5" />}
              </div>
              <p className={`text-xs ${i === step ? "gold-text font-semibold" : "text-[hsl(40_10%_65%)]"}`}>{s.t}</p>
            </div>
          ))}
        </div>

        <div className="lux-card rounded-2xl p-8 luxury-shadow min-h-[360px]">
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-heading font-bold mb-4">بيانات الشركة</h2>
              <input className={inputCls} placeholder="اسم الشركة *" value={company.name} onChange={(e) => setCompany({ ...company, name: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <input dir="ltr" className={inputCls} placeholder="البريد الرسمى" value={company.email} onChange={(e) => setCompany({ ...company, email: e.target.value })} />
                <input dir="ltr" className={inputCls} placeholder="رقم الهاتف" value={company.phone} onChange={(e) => setCompany({ ...company, phone: e.target.value })} />
              </div>
              <input className={inputCls} placeholder="العنوان" value={company.address} onChange={(e) => setCompany({ ...company, address: e.target.value })} />
              <input dir="ltr" className={inputCls} placeholder="السجل التجارى" value={company.cr} onChange={(e) => setCompany({ ...company, cr: e.target.value })} />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-heading font-bold">دعوة الفريق</h2>
              <p className="text-sm text-[hsl(40_10%_65%)]">أضف زملاءك ليبدأوا العمل معك — يمكنك تخطى هذه الخطوة.</p>
              {invites.map((v, i) => (
                <input
                  key={i}
                  dir="ltr"
                  type="email"
                  className={inputCls}
                  placeholder="teammate@company.com"
                  value={v}
                  onChange={(e) => setInvites(invites.map((x, j) => (j === i ? e.target.value : x)))}
                />
              ))}
              <button onClick={() => setInvites([...invites, ""])} className="text-sm gold-text hover:underline">+ إضافة عضو آخر</button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-heading font-bold">أضف أول عقار (اختيارى)</h2>
              <p className="text-sm text-[hsl(40_10%_65%)]">جرّب المنصة بإضافة عقار سريع — تقدر تضيف تفاصيل أكتر لاحقاً.</p>
              <input className={inputCls} placeholder="عنوان العقار" value={property.title} onChange={(e) => setProperty({ ...property, title: e.target.value })} />
              <input className={inputCls} placeholder="الموقع" value={property.location} onChange={(e) => setProperty({ ...property, location: e.target.value })} />
              <input dir="ltr" type="number" className={inputCls} placeholder="السعر (ر.س)" value={property.price} onChange={(e) => setProperty({ ...property, price: e.target.value })} />
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-heading font-bold mb-2">اختر الباقة</h2>
              <p className="text-sm text-[hsl(40_10%_65%)] mb-5">تجربة مجانية 14 يوم — بدون خصم فورى.</p>
              <div className="grid md:grid-cols-3 gap-3">
                {plans.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPlan(p.id)}
                    className={`text-right p-5 rounded-xl border-2 transition-all ${
                      plan === p.id ? "border-[hsl(40_70%_55%)] bg-[hsl(40_70%_55%/0.05)]" : "border-[hsl(40_30%_25%/0.3)] bg-[hsl(220_30%_5%)]"
                    }`}
                  >
                    {p.pop && <span className="text-[10px] gold-gradient text-[hsl(220_30%_10%)] px-2 py-0.5 rounded-full font-bold">الأكثر شعبية</span>}
                    <h3 className="font-heading font-bold text-lg mt-2">{p.id}</h3>
                    <p className="text-xs text-[hsl(40_10%_65%)] mb-3">{p.desc}</p>
                    <p><span className="text-2xl font-heading font-bold gold-text">{p.price}</span> <span className="text-xs text-[hsl(40_10%_65%)]">ر.س/شهر</span></p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mt-6">
          <Button variant="ghost" onClick={back} disabled={step === 0} className="text-[hsl(40_15%_85%)]">
            <ArrowRight className="w-4 h-4 ml-1" /> السابق
          </Button>
          {step < 3 ? (
            <Button onClick={next} className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-11 px-6">
              التالى <ArrowLeft className="w-4 h-4 mr-1" />
            </Button>
          ) : (
            <Button onClick={finish} className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-11 px-6">
              إنهاء الإعداد وابدأ الآن
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
