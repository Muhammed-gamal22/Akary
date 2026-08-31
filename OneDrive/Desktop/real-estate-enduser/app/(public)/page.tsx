"use client";
import { useState } from "react";
import Link from "next/link";
import {
    ArrowLeft, Search, MapPin, Bed, Bath, Maximize, Building2, Users,
    ShieldCheck, Headphones, TrendingUp, Award, Sparkles, Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { properties, projects, formatPrice } from "@/data/siteData";
import heroVilla from "@/assets/hero-villa.jpg";
import { useRouter } from "next/navigation";


const stats = [
    { icon: Building2, v: "+1,200", l: "عقار معروض" },
    { icon: Users, v: "+8,500", l: "عميل سعيد" },
    { icon: Award, v: "18", l: "سنة خبرة" },
    { icon: TrendingUp, v: "+3,400", l: "صفقة ناجحة" },
];

const advantages = [
    { icon: ShieldCheck, t: "موثوقية وأمان", d: "كل عقار موثّق ومراجَع من فريقنا القانونى قبل العرض." },
    { icon: Search, t: "بحث ذكى", d: "فلاتر دقيقة حسب المدينة، النوع، الغرض والسعر توصلك لعقارك بسرعة." },
    { icon: Headphones, t: "استشارة مجانية", d: "مستشار عقارى مخصص يرافقك من أول معاينة حتى توقيع العقد." },
    { icon: Sparkles, t: "عقارات مميزة", d: "محفظة منتقاة من الفلل والشقق والمشاريع فى أرقى المواقع." },
];

const Home = () => {
    const [q, setQ] = useState("");
    const [city, setCity] = useState("جميع المدن");
    const [type, setType] = useState("جميع الأنواع");
    const router = useRouter();
    const featured = properties.slice(0, 6);
    const submitSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (q.trim()) params.set("q", q.trim());
        if (city !== "جميع المدن") params.set("city", city);
        if (type !== "جميع الأنواع") params.set("type", type);
        router.push(`/properties${params.toString() ? `?${params}` : ""}`);
    };

    const selectCls =
        "h-12 rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.35)] px-4 text-sm text-[hsl(40_30%_95%)] outline-none focus:border-[hsl(40_65%_55%/0.6)]";

    return (
        <>
            {/* HERO */}
            <section className="relative min-h-[92vh] flex items-center overflow-hidden pt-20">
                <img
                    src={heroVilla.src}
                    alt="فيلا فاخرة معروضة للبيع فى الرياض"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-[hsl(220_30%_5%/0.95)] via-[hsl(220_30%_5%/0.8)] to-[hsl(220_30%_5%/0.55)]" />

                <div className="container mx-auto relative z-10 py-20">
                    <div className="max-w-3xl space-y-6 animate-fade-up">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border gold-border bg-[hsl(220_30%_5%/0.5)] backdrop-blur-sm">
                            <Sparkles className="w-4 h-4 text-[hsl(40_70%_60%)]" />
                            <span className="text-xs tracking-widest gold-text font-semibold">أرقى العقارات فى المملكة</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-heading font-bold leading-tight text-balance">
                            ابحث عن <span className="gold-text">منزل أحلامك</span> بين أفخم العقارات
                        </h1>
                        <p className="text-lg text-[hsl(40_15%_88%)] leading-relaxed max-w-2xl">
                            فلل، شقق، بنتهاوس ومشاريع تطويرية فى الرياض وجدة والدمام — مع مستشار عقارى يرافقك خطوة بخطوة.
                        </p>

                        {/* Search bar */}
                        <form onSubmit={submitSearch} className="lux-card rounded-2xl p-4 grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto] mt-4">
                            <div className="flex items-center gap-2 h-12 rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.35)] px-4">
                                <Search className="w-4 h-4 text-[hsl(40_15%_65%)]" />
                                <input
                                    value={q}
                                    onChange={(e) => setQ(e.target.value)}
                                    placeholder="ابحث باسم العقار أو الحى..."
                                    className="bg-transparent outline-none text-sm w-full text-[hsl(40_30%_95%)] placeholder:text-[hsl(40_10%_55%)]"
                                />
                            </div>
                            <select value={city} onChange={(e) => setCity(e.target.value)} className={selectCls}>
                                {["جميع المدن", "الرياض", "جدة", "الدمام"].map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <select value={type} onChange={(e) => setType(e.target.value)} className={selectCls}>
                                {["جميع الأنواع", "فيلا", "شقة", "بنتهاوس", "مكتب"].map((t) => <option key={t} value={t}>{t}</option>)}
                            </select>
                            <Button type="submit" className="h-12 px-7 gold-gradient text-[hsl(220_30%_10%)] font-semibold hover:opacity-90">
                                ابحث
                            </Button>
                        </form>
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section className="py-14 border-y border-[hsl(40_30%_25%/0.2)] bg-[hsl(220_30%_5%)]">
                <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((s, i) => (
                        <div key={i} className="text-center space-y-2">
                            <div className="w-12 h-12 mx-auto rounded-xl gold-gradient flex items-center justify-center">
                                <s.icon className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                            </div>
                            <p className="text-3xl font-heading font-bold text-white">{s.v}</p>
                            <p className="text-xs text-[hsl(40_10%_65%)]">{s.l}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* FEATURED PROPERTIES */}
            <section className="py-20">
                <div className="container mx-auto">
                    <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                        <div>
                            <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">عقارات مميزة</p>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">أحدث ما وصلنا</h2>
                        </div>
                        <Link href="/properties" className="flex items-center gap-2 text-sm text-[hsl(40_70%_60%)] hover:underline">
                            كل العقارات <ArrowLeft className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {featured.map((p) => (
                            <Link key={p.id} href={`/properties/${p.id}`} className="group lux-card rounded-2xl overflow-hidden hover:luxury-shadow transition-all duration-500">
                                <div className="relative h-56 overflow-hidden">
                                    <img
                                        src={p.image}
                                        alt={p.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-[11px] font-semibold gold-gradient text-[hsl(220_30%_10%)]">
                                        {p.purpose}
                                    </span>
                                </div>
                                <div className="p-6 space-y-3">
                                    <h3 className="font-heading font-bold text-lg text-white group-hover:text-[hsl(40_70%_60%)] transition-colors">{p.title}</h3>
                                    <p className="text-xs text-[hsl(40_10%_65%)] flex items-center gap-1.5">
                                        <MapPin className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{p.location}
                                    </p>
                                    <div className="flex items-center gap-4 text-xs text-[hsl(40_15%_80%)] pt-2 border-t border-[hsl(40_30%_25%/0.2)]">
                                        <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" />{p.beds}</span>
                                        <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" />{p.baths}</span>
                                        <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" />{p.area} م²</span>
                                    </div>
                                    <p className="text-xl font-heading font-bold gold-text">{formatPrice(p.price)} <span className="text-xs">ر.س</span></p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ADVANTAGES */}
            <section className="py-20 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">مميزاتنا</p>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">لماذا يختارنا العملاء؟</h2>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {advantages.map((a, i) => (
                            <div key={i} className="lux-card rounded-2xl p-7 space-y-3">
                                <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center">
                                    <a.icon className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                                </div>
                                <h3 className="font-heading font-bold text-lg text-white">{a.t}</h3>
                                <p className="text-sm text-[hsl(40_15%_78%)] leading-relaxed">{a.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROJECTS */}
            <section className="py-20">
                <div className="container mx-auto">
                    <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                        <div>
                            <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">المشاريع</p>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">مشاريع تطويرية قيد التنفيذ</h2>
                        </div>
                        <Link href="/projects" className="flex items-center gap-2 text-sm text-[hsl(40_70%_60%)] hover:underline">
                            كل المشاريع <ArrowLeft className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {projects.map((pr) => (
                            <Link key={pr.id} href={`/projects/${pr.id}`} className="group lux-card rounded-2xl overflow-hidden hover:luxury-shadow transition-all duration-500">
                                <div className="h-48 overflow-hidden">
                                    <img src={pr.image} alt={pr.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                </div>
                                <div className="p-6 space-y-3">
                                    <h3 className="font-heading font-bold text-lg text-white group-hover:text-[hsl(40_70%_60%)] transition-colors">{pr.name}</h3>
                                    <p className="text-xs text-[hsl(40_10%_65%)] flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{pr.location}</p>
                                    <p className="text-xs text-[hsl(40_10%_65%)] flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />التسليم {pr.deliveryDate}</p>
                                    <div className="h-2 rounded-full bg-[hsl(220_25%_14%)] overflow-hidden">
                                        <div className="h-full gold-gradient rounded-full" style={{ width: `${pr.progress}%` }} />
                                    </div>
                                    <div className="flex justify-between text-[11px] text-[hsl(40_10%_65%)]">
                                        <span>الإنجاز {pr.progress}%</span>
                                        <span>{pr.units} وحدة</span>
                                    </div>
                                    <p className="text-sm font-heading font-bold gold-text">تبدأ من {formatPrice(pr.startPrice)} ر.س</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-[hsl(220_30%_5%)] border-t border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto">
                    <div className="lux-card rounded-3xl p-10 md:p-14 text-center max-w-4xl mx-auto space-y-6">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
                            جاهز تبدأ رحلة <span className="gold-text">عقارك الجديد</span>؟
                        </h2>
                        <p className="text-[hsl(40_15%_82%)] max-w-2xl mx-auto leading-relaxed">
                            اترك بياناتك وسيتواصل معك مستشار عقارى خلال 24 ساعة لترتيب معاينة للعقارات المناسبة لك.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <Button asChild size="lg" className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-14 px-8 hover:opacity-90">
                                <Link href="/contact">تواصل معنا</Link>
                            </Button>
                            <Button asChild size="lg" variant="outline" className="h-14 px-8 bg-transparent border-[hsl(40_50%_50%/0.4)] text-white hover:bg-[hsl(40_70%_55%/0.1)] hover:text-[hsl(40_70%_60%)]">
                                <Link href="/properties">تصفح العقارات</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;