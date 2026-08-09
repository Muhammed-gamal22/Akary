
import {
    ArrowLeft, Sparkles, Building2, Users, TrendingUp, Shield,
    BarChart3, Zap, Layers, CheckCircle2, Star, LayoutDashboard,
    MessageSquare, FileText, PieChart, Rocket
} from "lucide-react";
import SiteLayout from "@/app/(public)/layout";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const features = [
    { icon: Building2, title: "إدارة العقارات", desc: "أرشفة كاملة للعقارات والوحدات مع صور ومستندات ومواقع." },
    { icon: Users, title: "CRM للعملاء المحتملين", desc: "تتبع الـ Leads من أول اتصال حتى إتمام الصفقة." },
    { icon: BarChart3, title: "تقارير وتحليلات", desc: "لوحات مؤشرات ذكية لفهم أداء الفريق والمبيعات." },
    { icon: Layers, title: "إدارة المشاريع", desc: "خطط تسليم، مراحل إنجاز، وحدات ومخزون بشكل مرئي." },
    { icon: Shield, title: "أدوار وصلاحيات", desc: "تحكم دقيق فيمن يشوف ويعدل، مع سجل نشاط كامل." },
    { icon: Zap, title: "أتمتة المهام", desc: "تنبيهات، متابعات وواتساب/إيميل تلقائى للعملاء." },
];

const logos = ["الرياض للتطوير", "دار الخليج", "أبراج الشرق", "المدائن العقارية", "روافد", "منارات"];

const testimonials = [
    { name: "خالد الأحمدي", role: "مدير مبيعات — دار الخليج", text: "منصة عقارى غيرت شكل شغلنا. كل الفريق دلوقتى على نفس الصفحة والتقارير بتوصل فى ثوانى." },
    { name: "منى الشمرى", role: "مؤسس — روافد العقارية", text: "قدرنا نضاعف عدد الصفقات بنسبة 40% خلال 6 شهور بس بفضل تتبع العملاء المحتملين." },
    { name: "أحمد الفهد", role: "COO — أبراج الشرق", text: "أفضل استثمار عملناه هذا العام. الدعم سريع والمنتج بيتطور باستمرار." },
];

const Home = () => {
    return (
        <SiteLayout>
            {/* HERO */}
            <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
                <div className="absolute inset-0 bg-[hsl(220_30%_5%)]" />
                <div className="absolute inset-0 opacity-30" style={{
                    backgroundImage: "radial-gradient(circle at 20% 20%, hsl(40 70% 55% / 0.15), transparent 40%), radial-gradient(circle at 80% 60%, hsl(40 70% 55% / 0.1), transparent 40%)"
                }} />

                <div className="container mx-auto relative z-10 py-16">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 animate-fade-up">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border gold-border bg-[hsl(220_30%_5%/0.4)] backdrop-blur-sm">
                                <Sparkles className="w-4 h-4 text-[hsl(40_70%_60%)]" />
                                <span className="text-xs tracking-widest gold-text font-semibold">SaaS #1 للشركات العقارية</span>
                            </div>
                            <h1 className="text-5xl md:text-6xl font-heading font-bold leading-tight text-balance">
                                أدر <span className="gold-text">شركتك العقارية</span> من مكان واحد
                            </h1>
                            <p className="text-lg text-[hsl(40_15%_85%)] leading-relaxed max-w-xl">
                                عقاري منصة SaaS متكاملة تجمع العقارات، المشاريع، الوحدات، العملاء المحتملين، الفريق والتقارير فى داشبورد واحد أنيق وسريع.
                            </p>
                            <div className="flex flex-wrap gap-3 pt-2">
                                <Button asChild className="gold-gradient text-[hsl(220_30%_10%)] hover:opacity-90 font-semibold h-14 px-8">
                                    <Link href="/signup">
                                        ابدأ 14 يوم مجاناً
                                        <ArrowLeft className="w-4 h-4 mr-2" />
                                    </Link>
                                </Button>
                                <Button asChild className="h-14 px-8 bg-transparent border-[hsl(40_50%_50%/0.4)] text-white hover:bg-[hsl(40_70%_55%/0.1)] hover:text-[hsl(40_70%_60%)]">
                                    <Link href="/features">اكتشف المميزات</Link>
                                </Button>
                            </div>
                            <div className="flex items-center gap-6 pt-6 text-xs text-[hsl(40_10%_65%)]">
                                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[hsl(40_70%_60%)]" /> بدون بطاقة ائتمان</span>
                                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[hsl(40_70%_60%)]" /> إعداد فى 5 دقايق</span>
                                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[hsl(40_70%_60%)]" /> دعم عربى 24/7</span>
                            </div>
                        </div>

                        {/* Dashboard mockup */}
                        <div className="relative animate-fade-up">
                            <div className="absolute -inset-8 gold-gradient opacity-20 blur-3xl rounded-full" />
                            <div className="relative lux-card rounded-2xl p-4 luxury-shadow">
                                <div className="flex items-center gap-1.5 pb-3 border-b border-[hsl(40_30%_25%/0.2)]">
                                    <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
                                    <span className="text-[10px] text-[hsl(40_10%_55%)] mr-auto">app.aqari.sa/admin</span>
                                </div>
                                <div className="pt-4 space-y-4">
                                    <div className="grid grid-cols-3 gap-3">
                                        {[
                                            { l: "العقارات", v: "1,284", i: Building2 },
                                            { l: "الليدز", v: "342", i: Users },
                                            { l: "المبيعات", v: "18.4M", i: TrendingUp },
                                        ].map((s, i) => (
                                            <div key={i} className="border border-[hsl(40_30%_25%/0.3)] rounded-lg p-3 bg-[hsl(220_30%_5%/0.6)]">
                                                <s.i className="w-4 h-4 text-[hsl(40_70%_60%)] mb-2" />
                                                <p className="text-lg font-bold gold-text">{s.v}</p>
                                                <p className="text-[10px] text-[hsl(40_10%_65%)]">{s.l}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="border border-[hsl(40_30%_25%/0.3)] rounded-lg p-4 bg-[hsl(220_30%_5%/0.6)] h-40 flex items-end gap-2">
                                        {[40, 65, 45, 80, 60, 90, 70, 85, 55, 75, 95, 68].map((h, i) => (
                                            <div key={i} className="flex-1 gold-gradient rounded-t opacity-80" style={{ height: `${h}%` }} />
                                        ))}
                                    </div>
                                    <div className="space-y-2">
                                        {["فيلا الرياض A-102", "بنتهاوس جدة B-9", "شقة الدمام C-14"].map((t, i) => (
                                            <div key={i} className="flex items-center justify-between border border-[hsl(40_30%_25%/0.2)] rounded-lg p-2.5 text-xs">
                                                <span className="text-white">{t}</span>
                                                <span className="gold-text">جديد</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* LOGOS */}
            <section className="py-14 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto">
                    <p className="text-center text-xs tracking-widest uppercase gold-text font-semibold mb-8">شركات عقارية رائدة تثق فى عقارى</p>
                    <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
                        {logos.map((l) => (
                            <span key={l} className="text-lg md:text-xl font-heading font-bold text-[hsl(40_15%_60%)] hover:text-[hsl(40_70%_60%)] transition-colors">{l}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section className="py-20">
                <div className="container mx-auto">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { v: "+250", l: "شركة تستخدم عقارى" },
                            { v: "+45K", l: "عقار مُدار على المنصة" },
                            { v: "+120K", l: "عميل محتمل تم تتبعه" },
                            { v: "99.9%", l: "وقت تشغيل مضمون" },
                        ].map((s, i) => (
                            <div key={i} className="text-center space-y-2">
                                <p className="text-4xl md:text-5xl font-heading font-bold gold-text">{s.v}</p>
                                <p className="text-sm text-[hsl(40_10%_65%)]">{s.l}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FEATURES GRID */}
            <section className="py-24 bg-[hsl(220_30%_5%)]">
                <div className="container mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">كل ما تحتاجه شركتك</p>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">منصة واحدة لكل عمليات العقار</h2>
                        <p className="text-[hsl(40_10%_65%)]">من إدراج العقار حتى إتمام الصفقة، مروراً بتتبع العملاء وإدارة الفريق.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f, i) => (
                            <div key={i} className="lux-card rounded-2xl p-8 hover:luxury-shadow transition-all group">
                                <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <f.icon className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                                </div>
                                <h3 className="text-lg font-heading font-bold text-white mb-2">{f.title}</h3>
                                <p className="text-sm text-[hsl(40_10%_65%)] leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <Button asChild className="border-[hsl(40_50%_50%/0.4)] bg-transparent text-white hover:bg-[hsl(40_70%_55%/0.1)] hover:text-[hsl(40_70%_60%)]">
                            <Link href="/features">شوف كل المميزات <ArrowLeft className="w-4 h-4 mr-2" /></Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="py-24">
                <div className="container mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">إزاى تبدأ</p>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">3 خطوات فقط للانطلاق</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { n: "01", i: Rocket, t: "سجّل شركتك", d: "أنشئ حساب شركتك فى دقائق واختر الباقة المناسبة." },
                            { n: "02", i: LayoutDashboard, t: "أضف بياناتك", d: "استورد أو أضف العقارات، الفريق والعملاء المحتملين." },
                            { n: "03", i: PieChart, t: "أدر وقس النمو", d: "تابع المؤشرات، تقارير الأداء وقرارات مبنية على بيانات." },
                        ].map((s, i) => (
                            <div key={i} className="lux-card rounded-2xl p-8 relative overflow-hidden">
                                <span className="absolute -top-4 -left-4 text-8xl font-heading font-bold text-[hsl(40_70%_55%/0.08)]">{s.n}</span>
                                <s.i className="w-10 h-10 text-[hsl(40_70%_60%)] mb-4 relative" />
                                <h3 className="text-xl font-heading font-bold text-white mb-2 relative">{s.t}</h3>
                                <p className="text-sm text-[hsl(40_10%_65%)] relative">{s.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="py-24 bg-[hsl(220_30%_5%)]">
                <div className="container mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-14">
                        <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">آراء العملاء</p>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">شركات نجحت مع عقارى</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {testimonials.map((t, i) => (
                            <div key={i} className="lux-card rounded-2xl p-8">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-[hsl(40_70%_60%)] text-[hsl(40_70%_60%)]" />)}
                                </div>
                                <p className="text-[hsl(40_15%_85%)] leading-relaxed mb-6">"{t.text}"</p>
                                <div className="border-t border-[hsl(40_30%_25%/0.2)] pt-4">
                                    <p className="font-heading font-bold text-white">{t.name}</p>
                                    <p className="text-xs gold-text">{t.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 border-t border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto">
                    <div className="lux-card rounded-3xl p-12 md:p-16 text-center luxury-shadow relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-72 h-72 gold-gradient opacity-10 blur-3xl rounded-full" />
                        <div className="absolute bottom-0 left-0 w-72 h-72 gold-gradient opacity-10 blur-3xl rounded-full" />
                        <div className="relative space-y-6 max-w-2xl mx-auto">
                            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">جاهز تنقل شركتك للمستوى التالى؟</h2>
                            <p className="text-[hsl(40_15%_85%)] text-lg">ابدأ تجربتك المجانية لمدة 14 يوم — بدون بطاقة ائتمان، بدون تعقيد.</p>
                            <div className="flex flex-wrap gap-3 justify-center">
                                <Button asChild className="gold-gradient text-[hsl(220_30%_10%)] hover:opacity-90 font-semibold h-14 px-10">
                                    <Link href="/signup">ابدأ الآن مجاناً</Link>
                                </Button>
                                <Button asChild className="h-14 px-10 bg-transparent border-[hsl(40_50%_50%/0.4)] text-white hover:bg-[hsl(40_70%_55%/0.1)] hover:text-[hsl(40_70%_60%)]">
                                    <Link href="/contact">تحدث مع المبيعات</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </SiteLayout>
    );
};

export default Home;