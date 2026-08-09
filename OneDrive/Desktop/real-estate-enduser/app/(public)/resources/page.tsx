"use client";
import SiteLayout from "@/app/(public)/layout";
import { Button } from "@/components/ui/button";
import { BookOpen, FileText, Video, HelpCircle, ArrowLeft, Calendar } from "lucide-react";
import Link from "next/link";

const articles = [
    {
        cat: "دليل",
        title: "كيف تدير 1000 عقار بكفاءة بدون فوضى",
        excerpt: "تعرف على أفضل الممارسات لتنظيم مخزون العقارات الكبير وأتمتة العمليات المتكررة.",
        date: "12 يونيو 2026",
        read: "5 دقائق",
    },
    {
        cat: "نمو",
        title: "5 طرق لمضاعفة تحويلات العملاء المحتملين",
        excerpt: "استراتيجيات مجربة من أنجح الشركات العقارية لتحويل الليدز إلى صفقات.",
        date: "28 مايو 2026",
        read: "7 دقائق",
    },
    {
        cat: "تقنية",
        title: "لماذا تختار الشركات العقارية SaaS بدلاً من الأنظمة التقليدية",
        excerpt: "مقارنة شاملة بين حلول SaaS والأنظمة المحلية من ناحية التكلفة والأمان والمرونة.",
        date: "15 مايو 2026",
        read: "6 دقائق",
    },
    {
        cat: "تحديثات",
        title: "الجديد فى عقارى: تكامل واتساب المتقدم",
        excerpt: "أطلقنا تكاملات جديدة مع واتساب Business تسمح لك بالرد التلقائى وتوزيع الرسائل.",
        date: "2 مايو 2026",
        read: "3 دقائق",
    },
];

const resources = [
    { i: BookOpen, t: "دليل البدء السريع", d: "إعداد حسابك من الصفر" },
    { i: Video, t: "فيديوهات تعليمية", d: "شروحات مصورة لكل الميزات" },
    { i: FileText, t: "مركز التوثيق", d: "دليل شامل ومرجع الـ API" },
    { i: HelpCircle, t: "الأسئلة الشائعة", d: "إجابات لأكثر الأسئلة تكراراً", to: "/faq" },
];

const Resources = () => {
    return (
        <SiteLayout>
            <section className="pt-32 pb-16 border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto text-center max-w-3xl">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">الموارد والمدونة</p>
                    <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-5">
                        كل ما تحتاجه <span className="gold-text">لتنمية</span> شركتك
                    </h1>
                    <p className="text-lg text-[hsl(40_15%_85%)]">مقالات، أدلة، وفيديوهات لمساعدتك على تحقيق أقصى استفادة من عقارى.</p>
                </div>
            </section>

            {/* Resource categories */}
            <section className="py-16">
                <div className="container mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {resources.map((r, i) => {
                            const Wrap: any = r.to ? Link : "div";
                            const props = r.to ? { href: r.to } : {};
                            return (
                                <Wrap key={i} {...props} className="lux-card rounded-2xl p-6 hover:luxury-shadow transition-all group cursor-pointer">
                                    <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <r.i className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                                    </div>
                                    <h3 className="font-heading font-bold text-white mb-1">{r.t}</h3>
                                    <p className="text-sm text-[hsl(40_10%_65%)]">{r.d}</p>
                                </Wrap>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Blog articles */}
            <section className="py-16 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto">
                    <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
                        <div>
                            <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-2">المدونة</p>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">أحدث المقالات</h2>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {articles.map((a, i) => (
                            <article key={i} className="lux-card rounded-2xl p-8 group hover:luxury-shadow transition-all cursor-pointer">
                                <div className="flex items-center gap-3 text-xs text-[hsl(40_10%_65%)] mb-3">
                                    <span className="px-3 py-1 rounded-full gold-gradient text-[hsl(220_30%_10%)] font-semibold">{a.cat}</span>
                                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{a.date}</span>
                                    <span>• {a.read}</span>
                                </div>
                                <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-[hsl(40_70%_60%)] transition-colors">{a.title}</h3>
                                <p className="text-sm text-[hsl(40_15%_85%)] leading-relaxed mb-4">{a.excerpt}</p>
                                <span className="text-sm gold-text inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                                    اقرأ المقال <ArrowLeft className="w-4 h-4" />
                                </span>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-20">
                <div className="container mx-auto">
                    <div className="lux-card rounded-3xl p-10 md:p-14 text-center max-w-3xl mx-auto luxury-shadow relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 gold-gradient opacity-10 blur-3xl rounded-full" />
                        <div className="relative">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-3">اشترك فى نشرتنا</h2>
                            <p className="text-[hsl(40_15%_85%)] mb-6">أفكار ونصائح عقارية وتقنية أسبوعياً فى بريدك.</p>
                            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                                <input
                                    type="email"
                                    placeholder="بريدك الإلكترونى"
                                    className="flex-1 bg-[hsl(220_30%_5%)] border gold-border rounded-lg px-4 py-3 text-white outline-none focus:border-[hsl(40_70%_60%)]"
                                    dir="ltr"
                                />
                                <Button className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-12 px-6">اشترك</Button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
};

export default Resources;