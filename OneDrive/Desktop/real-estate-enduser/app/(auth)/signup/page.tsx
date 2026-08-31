"use client";
import { useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { toast } from "sonner";
// import SiteLayout from "@/components/site/";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Check, Building2, ArrowLeft } from "lucide-react";

const schema = z.object({
    companyName: z.string().trim().min(2, "اسم الشركة قصير").max(120),
    fullName: z.string().trim().min(2, "الاسم قصير").max(100),
    email: z.string().trim().email("بريد غير صالح").max(255),
    phone: z.string().trim().regex(/^[0-9+\-\s()]{8,20}$/, "رقم غير صالح"),
    plan: z.enum(["basic", "pro", "enterprise"]),
});

const planLabels = { basic: "أساسى", pro: "احترافى", enterprise: "مؤسسى" } as const;

const SignUp = () => {
    const router = useRouter();
    const [form, setForm] = useState({
        companyName: "",
        fullName: "",
        email: "",
        phone: "",
        plan: "pro" as "basic" | "pro" | "enterprise",
    });
    const [loading, setLoading] = useState(false);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const r = schema.safeParse(form);
        if (!r.success) return toast.error(r.error.issues[0].message);
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            toast.success(`تم إنشاء حساب ${form.companyName} بنجاح! ابدأ تجربتك.`);
            router.push("/onboarding");
        }, 900);
    };

    const inputCls =
        "w-full bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[hsl(40_70%_60%)] placeholder:text-[hsl(40_10%_55%)] transition-colors";

    return (
        // <SiteLayout>
        <section className="pt-32 pb-20">
            <div className="container mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Left - value prop */}
                    <div className="space-y-8">
                        <div>
                            <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">تجربة مجانية 14 يوم</p>
                            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
                                ابدأ رحلة شركتك مع <span className="gold-text">عقارى</span>
                            </h1>
                            <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                                أنشئ حساب شركتك فى دقائق، وابدأ إدارة عقاراتك، مشاريعك وعملاءك من مكان واحد.
                            </p>
                        </div>

                        <ul className="space-y-4">
                            {[
                                "بدون بطاقة ائتمان مطلوبة",
                                "إعداد فورى فى أقل من 5 دقايق",
                                "دعم عربى فى أى وقت",
                                "بياناتك آمنة ومشفرة",
                                "ألغِ فى أى وقت بدون التزامات",
                            ].map((t, i) => (
                                <li key={i} className="flex items-center gap-3 text-[hsl(40_15%_85%)]">
                                    <span className="w-6 h-6 rounded-full gold-gradient flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5 text-[hsl(220_30%_10%)]" />
                                    </span>
                                    {t}
                                </li>
                            ))}
                        </ul>

                        <div className="lux-card rounded-xl p-5 border-[hsl(40_70%_55%/0.3)]">
                            <p className="text-sm text-[hsl(40_15%_85%)] italic mb-3">"وفّرنا شهر عمل فى أول 3 أسابيع فقط."</p>
                            <p className="text-xs gold-text">— خالد الأحمدي، دار الخليج العقارية</p>
                        </div>
                    </div>

                    {/* Right - form */}
                    <div className="lux-card rounded-2xl p-8 md:p-10 luxury-shadow">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center">
                                <Building2 className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                            </div>
                            <div>
                                <h2 className="font-heading font-bold text-xl text-white">إنشاء حساب شركة</h2>
                                <p className="text-xs text-[hsl(40_10%_65%)]">أدخل بياناتك للبدء</p>
                            </div>
                        </div>

                        <form onSubmit={submit} className="space-y-3">
                            {/* <div>
                                <label className="text-xs text-[hsl(40_10%_65%)] mb-1.5 block">اسم الشركة</label>
                                <input className={inputCls} value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} placeholder="مثال: دار الخليج العقارية" maxLength={120} required />
                            </div> */}
                            <div>
                                <label className="text-xs text-[hsl(40_10%_65%)] mb-1.5 block">اسمك الكامل</label>
                                <input className={inputCls} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="الاسم الأول والأخير" maxLength={100} required />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs text-[hsl(40_10%_65%)] mb-1.5 block">البريد الإلكترونى</label>
                                    <input type="email" className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" maxLength={255} required dir="ltr" />
                                </div>
                                <div>
                                    <label className="text-xs text-[hsl(40_10%_65%)] mb-1.5 block">رقم الجوال</label>
                                    <input type="tel" className={inputCls} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+966 5X XXX XXXX" maxLength={20} required dir="ltr" />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs text-[hsl(40_10%_65%)] mb-1.5 block">اختر الباقة</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {(Object.keys(planLabels) as (keyof typeof planLabels)[]).map((k) => (
                                        <button
                                            key={k}
                                            type="button"
                                            onClick={() => setForm({ ...form, plan: k })}
                                            className={`p-3 rounded-lg text-sm font-semibold border transition-all ${form.plan === k
                                                ? "gold-gradient text-[hsl(220_30%_10%)] border-transparent"
                                                : "bg-[hsl(220_30%_5%)] border-[hsl(40_30%_25%/0.3)] text-[hsl(40_15%_85%)] hover:border-[hsl(40_70%_60%)]"
                                                }`}
                                        >
                                            {planLabels[k]}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <Button type="submit" disabled={loading} className="w-full gold-gradient text-[hsl(220_30%_10%)] font-semibold h-12 mt-4">
                                {loading ? "جارٍ إنشاء الحساب..." : "ابدأ التجربة المجانية"}
                                <ArrowLeft className="w-4 h-4 mr-2" />
                            </Button>

                            <p className="text-xs text-center text-[hsl(40_10%_55%)] mt-2">
                                عندك حساب بالفعل؟{" "}
                                <Link href="/admin" className="gold-text hover:underline">سجّل الدخول</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
        // </SiteLayout>
    );
};

export default SignUp;
