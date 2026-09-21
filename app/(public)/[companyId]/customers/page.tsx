import SiteLayout from "@/app/(public)/[companyId]/layout";
import { Button } from "@/components/ui/button";
import { Quote, TrendingUp, Users, Building2 } from "lucide-react";
import Link from "next/link";

const stories = [
    {
        company: "دار الخليج العقارية",
        logo: "دار الخليج",
        industry: "تطوير عقارى",
        metric: { v: "+40%", l: "زيادة فى المبيعات" },
        quote: "منصة عقارى وحّدت فريق المبيعات كله على نفس الأدوات. التقارير بقت لحظية والقرارات أسرع.",
        person: "خالد الأحمدي — مدير المبيعات",
    },
    {
        company: "روافد العقارية",
        logo: "روافد",
        industry: "وساطة عقارية",
        metric: { v: "3x", l: "أسرع فى إغلاق الصفقات" },
        quote: "قدرنا نتابع كل ليد بدون ما يضيع منّا واحد. الأتمتة وفرّت علينا ساعات يومياً.",
        person: "منى الشمرى — المؤسس",
    },
    {
        company: "أبراج الشرق",
        logo: "أبراج الشرق",
        industry: "استثمار وتطوير",
        metric: { v: "+2,500", l: "وحدة مُدارة على المنصة" },
        quote: "من أكبر الاستثمارات التقنية اللى عملناها، والدعم العربى ممتاز.",
        person: "أحمد الفهد — COO",
    },
];

const logos = ["الرياض للتطوير", "دار الخليج", "أبراج الشرق", "المدائن العقارية", "روافد", "منارات", "الوفاق", "الأصالة"];

const Customers = () => {
    return (
        <SiteLayout>
            <section className="pt-32 pb-16 border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto text-center max-w-3xl">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">قصص العملاء</p>
                    <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-5">شركات <span className="gold-text">تنمو</span> مع عقارى</h1>
                    <p className="text-lg text-[hsl(40_15%_85%)]">أكثر من 250 شركة عقارية تعتمد على منصتنا لإدارة عملياتها اليومية.</p>
                </div>
            </section>

            <section className="py-14 bg-[hsl(220_30%_5%)] border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto">
                    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
                        {logos.map((l) => (
                            <span key={l} className="text-lg font-heading font-bold text-[hsl(40_15%_60%)]">{l}</span>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto space-y-6">
                    {stories.map((s, i) => (
                        <div key={i} className="lux-card rounded-2xl p-8 md:p-10 grid lg:grid-cols-3 gap-8 items-center">
                            <div>
                                <div className="w-16 h-16 rounded-xl gold-gradient flex items-center justify-center mb-4">
                                    <Building2 className="w-7 h-7 text-[hsl(220_30%_10%)]" />
                                </div>
                                <h3 className="text-2xl font-heading font-bold text-white">{s.company}</h3>
                                <p className="text-sm gold-text mt-1">{s.industry}</p>
                            </div>
                            <div className="lg:col-span-2">
                                <Quote className="w-8 h-8 text-[hsl(40_70%_60%)] mb-3" />
                                <p className="text-lg text-[hsl(40_15%_85%)] leading-relaxed mb-4">"{s.quote}"</p>
                                <p className="text-sm text-[hsl(40_10%_65%)] mb-6">— {s.person}</p>
                                <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border gold-border bg-[hsl(220_30%_5%/0.4)]">
                                    <TrendingUp className="w-5 h-5 text-[hsl(40_70%_60%)]" />
                                    <span className="text-2xl font-heading font-bold gold-text">{s.metric.v}</span>
                                    <span className="text-sm text-[hsl(40_15%_85%)]">{s.metric.l}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-20 bg-[hsl(220_30%_5%)] border-t border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto text-center">
                    <Users className="w-12 h-12 text-[hsl(40_70%_60%)] mx-auto mb-4" />
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">انضم لعائلة عقارى</h2>
                    <p className="text-[hsl(40_15%_85%)] mb-6">ابدأ تجربتك اليوم وشوف الفرق فى أول أسبوع.</p>
                    <Button asChild size="lg" className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-14 px-10">
                        <Link href="/signup">ابدأ التجربة المجانية</Link>
                    </Button>
                </div>
            </section>
        </SiteLayout>
    );
};

export default Customers;