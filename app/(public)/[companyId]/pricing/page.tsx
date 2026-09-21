"use client"
import { useState } from "react";
import SiteLayout from "@/app/(public)/[companyId]/layout";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";

const plans = [
    {
        name: "أساسي",
        tagline: "للشركات الناشئة والفرق الصغيرة",
        monthly: 299,
        yearly: 249,
        features: [
            "حتى 100 عقار",
            "5 مستخدمين",
            "CRM أساسى للعملاء",
            "تقارير شهرية",
            "دعم بريدى",
        ],
        cta: "ابدأ التجربة",
        highlight: false,
    },
    {
        name: "احترافي",
        tagline: "الأكثر شعبية للشركات النامية",
        monthly: 699,
        yearly: 579,
        features: [
            "حتى 1,000 عقار",
            "20 مستخدم",
            "CRM متقدم + أتمتة",
            "تقارير حية غير محدودة",
            "تكامل واتساب وإيميل",
            "موقع عام لشركتك",
            "دعم أولوية",
        ],
        cta: "ابدأ التجربة",
        highlight: true,
    },
    {
        name: "مؤسسي",
        tagline: "للشركات الكبرى ومتعددة الفروع",
        monthly: 1499,
        yearly: 1249,
        features: [
            "عقارات ومستخدمين بلا حدود",
            "أدوار وصلاحيات مخصصة",
            "SLA + مدير حساب مخصص",
            "تكاملات API مخصصة",
            "تدريب الفريق فى الموقع",
            "دعم 24/7 هاتف وواتساب",
        ],
        cta: "تواصل مع المبيعات",
        highlight: false,
    },
];

const faqs = [
    { q: "هل يمكنني تغيير الباقة لاحقاً؟", a: "نعم، يمكنك الترقية أو التخفيض فى أى وقت من داخل لوحة التحكم." },
    { q: "ماذا يحدث بعد التجربة المجانية؟", a: "تختار الباقة المناسبة أو نتوقف بدون خصم أى مبالغ." },
    { q: "هل بياناتى فى أمان؟", a: "نستخدم تشفير من الدرجة الأولى ونسخ احتياطى يومى وسجلات نشاط كاملة." },
];

const Pricing = () => {
    const [yearly, setYearly] = useState(true);

    return (
        <SiteLayout>
            <section className="pt-32 pb-12 border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto text-center max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border gold-border bg-[hsl(220_30%_5%/0.4)] mb-4">
                        <Sparkles className="w-4 h-4 text-[hsl(40_70%_60%)]" />
                        <span className="text-xs tracking-widest gold-text font-semibold">أسعار شفافة</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-5">اختر ما يناسب <span className="gold-text">حجم شركتك</span></h1>
                    <p className="text-lg text-[hsl(40_15%_85%)] mb-8">جميع الباقات تشمل 14 يوم تجربة مجانية بدون بطاقة ائتمان.</p>

                    <div className="inline-flex items-center bg-[hsl(220_30%_5%)] border gold-border rounded-full p-1">
                        <button
                            onClick={() => setYearly(false)}
                            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${!yearly ? "gold-gradient text-[hsl(220_30%_10%)]" : "text-[hsl(40_15%_85%)]"}`}
                        >شهرى</button>
                        <button
                            onClick={() => setYearly(true)}
                            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${yearly ? "gold-gradient text-[hsl(220_30%_10%)]" : "text-[hsl(40_15%_85%)]"}`}
                        >سنوى <span className="text-[10px] mr-1">(وفّر 20%)</span></button>
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto">
                    <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {plans.map((p) => (
                            <div
                                key={p.name}
                                className={`lux-card rounded-2xl p-8 relative ${p.highlight ? "border-[hsl(40_70%_55%)] luxury-shadow scale-105" : ""}`}
                            >
                                {p.highlight && (
                                    <div className="absolute -top-3 right-1/2 translate-x-1/2 gold-gradient text-[hsl(220_30%_10%)] text-xs font-bold px-4 py-1 rounded-full">
                                        الأكثر مبيعاً
                                    </div>
                                )}
                                <h3 className="text-2xl font-heading font-bold text-white">{p.name}</h3>
                                <p className="text-sm text-[hsl(40_10%_65%)] mt-1 mb-6">{p.tagline}</p>
                                <div className="mb-6">
                                    <span className="text-5xl font-heading font-bold gold-text">{yearly ? p.yearly : p.monthly}</span>
                                    <span className="text-[hsl(40_10%_65%)] text-sm mr-2">ر.س / شهرياً</span>
                                </div>
                                <Button
                                    asChild
                                    className={`w-full h-12 font-semibold ${p.highlight ? "gold-gradient text-[hsl(220_30%_10%)]" : "bg-[hsl(220_30%_5%)] border gold-border text-white hover:bg-[hsl(40_70%_55%/0.1)]"}`}
                                >
                                    <Link href={p.name === "مؤسسي" ? "/contact" : "/signup"}>{p.cta}</Link>
                                </Button>
                                <ul className="space-y-3 mt-8 pt-6 border-t border-[hsl(40_30%_25%/0.2)]">
                                    {p.features.map((f, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-[hsl(40_15%_85%)]">
                                            <Check className="w-4 h-4 text-[hsl(40_70%_60%)] mt-0.5 shrink-0" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto max-w-3xl">
                    <h2 className="text-3xl font-heading font-bold text-white text-center mb-10">أسئلة عن الباقات</h2>
                    <div className="space-y-3">
                        {faqs.map((f, i) => (
                            <details key={i} className="lux-card rounded-xl p-5 group">
                                <summary className="cursor-pointer font-heading font-semibold text-white flex items-center justify-between">
                                    {f.q}
                                    <span className="gold-text group-open:rotate-45 transition-transform text-xl">+</span>
                                </summary>
                                <p className="text-sm text-[hsl(40_15%_85%)] mt-3 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
};

export default Pricing;