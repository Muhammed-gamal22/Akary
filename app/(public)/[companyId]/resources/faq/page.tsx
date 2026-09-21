import { useState } from "react";
import SiteLayout from "@/app/(public)/[companyId]/layout";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import Link from "next/link";

const categories = ["الكل", "عام", "الفواتير والاشتراك", "التقنية والأمان", "المميزات", "الدعم"];

const faqs = [
    { c: "عام", q: "إيه هى منصة عقارى؟", a: "منصة SaaS متكاملة تساعد الشركات العقارية على إدارة العقارات، المشاريع، الوحدات، العملاء المحتملين والفريق من مكان واحد." },
    { c: "عام", q: "لمين المنصة مناسبة؟", a: "لكل الشركات العقارية: شركات التطوير، الوساطة، إدارة الأملاك، والاستثمار العقارى بأى حجم." },
    { c: "الفواتير والاشتراك", q: "هل فيه تجربة مجانية؟", a: "نعم، 14 يوم مجاناً بدون بطاقة ائتمان وبدون التزامات." },
    { c: "الفواتير والاشتراك", q: "هل يمكنني تغيير الباقة لاحقاً؟", a: "أكيد، تقدر ترقّى أو تخفّض الباقة فى أى وقت من داخل لوحة تحكم شركتك." },
    { c: "الفواتير والاشتراك", q: "إيه طرق الدفع المتاحة؟", a: "بطاقات ائتمان، مدى، تحويل بنكى، وSTC Pay. الاشتراك السنوى يعطيك خصم 20%." },
    { c: "التقنية والأمان", q: "هل بياناتى فى أمان؟", a: "بياناتك مشفرة أثناء النقل والتخزين، مع نسخ احتياطى يومى وسجلات نشاط كاملة." },
    { c: "التقنية والأمان", q: "أين تُخزّن بياناتى؟", a: "على خوادم آمنة داخل المملكة العربية السعودية بمعايير SOC 2." },
    { c: "المميزات", q: "هل فيه تطبيق موبايل؟", a: "المنصة متجاوبة بالكامل وتعمل على أى جهاز، وتطبيق أصلى قادم قريباً." },
    { c: "المميزات", q: "هل تدعمون تكامل واتساب؟", a: "نعم، تكامل واتساب Business متاح فى الباقة الاحترافية والمؤسسية." },
    { c: "المميزات", q: "هل يمكن استيراد بيانات من نظام آخر؟", a: "نعم، ندعم استيراد Excel/CSV، وفريقنا يساعدك فى نقل بياناتك مجاناً." },
    { c: "الدعم", q: "إزاى أتواصل مع الدعم؟", a: "الدعم متاح عبر البريد لكل الباقات، وواتساب للاحترافية، و24/7 هاتفياً للمؤسسية." },
    { c: "الدعم", q: "هل فيه تدريب للفريق؟", a: "نعم، جلسات onboarding مجانية لكل الباقات وتدريب فى الموقع للمؤسسية." },
];

const FAQ = () => {
    const [q, setQ] = useState("");
    const [cat, setCat] = useState("الكل");
    const filtered = faqs.filter((f) => (cat === "الكل" || f.c === cat) && (q === "" || f.q.includes(q) || f.a.includes(q)));

    return (
        <SiteLayout>
            <section className="pt-32 pb-12 border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto text-center max-w-3xl">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">الأسئلة الشائعة</p>
                    <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-5">كيف يمكننا <span className="gold-text">مساعدتك؟</span></h1>
                    <div className="relative max-w-xl mx-auto mt-8">
                        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(40_70%_60%)]" />
                        <input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="ابحث فى الأسئلة الشائعة..."
                            className="w-full bg-[hsl(220_30%_5%)] border gold-border rounded-xl pr-12 pl-4 py-4 text-white outline-none focus:border-[hsl(40_70%_60%)]"
                        />
                    </div>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto max-w-3xl">
                    <div className="flex flex-wrap gap-2 mb-8 justify-center">
                        {categories.map((c) => (
                            <button
                                key={c}
                                onClick={() => setCat(c)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${cat === c
                                    ? "gold-gradient text-[hsl(220_30%_10%)]"
                                    : "bg-[hsl(220_30%_5%)] border gold-border text-[hsl(40_15%_85%)] hover:text-[hsl(40_70%_60%)]"
                                    }`}
                            >
                                {c}
                            </button>
                        ))}
                    </div>

                    <div className="space-y-3">
                        {filtered.length === 0 && (
                            <p className="text-center text-[hsl(40_10%_65%)] py-8">لا توجد نتائج مطابقة.</p>
                        )}
                        {filtered.map((f, i) => (
                            <details key={i} className="lux-card rounded-xl p-5 group">
                                <summary className="cursor-pointer font-heading font-semibold text-white flex items-center justify-between gap-4">
                                    <span>{f.q}</span>
                                    <span className="gold-text group-open:rotate-45 transition-transform text-2xl shrink-0">+</span>
                                </summary>
                                <p className="text-sm text-[hsl(40_15%_85%)] mt-3 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 bg-[hsl(220_30%_5%)] border-t border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto text-center max-w-2xl">
                    <h2 className="text-3xl font-heading font-bold text-white mb-3">لم تجد إجابتك؟</h2>
                    <p className="text-[hsl(40_15%_85%)] mb-6">فريقنا جاهز للرد على استفساراتك.</p>
                    <Button asChild size="lg" className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-12 px-8">
                        <Link href="/contact">تواصل مع الدعم</Link>
                    </Button>
                </div>
            </section>
        </SiteLayout>
    );
};

export default FAQ;