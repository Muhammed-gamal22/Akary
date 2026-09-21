import {
    Search,
    ShieldCheck, Headphones, Sparkles, Calendar,
} from "lucide-react";
import HomeHeader from "@/components/home/HomeHeader";
import CardStatics from "@/components/home/CardStatics";
import Properties from "@/components/home/Properties";



const advantages = [
    { icon: ShieldCheck, t: "موثوقية وأمان", d: "كل عقار موثّق ومراجَع من فريقنا القانونى قبل العرض." },
    { icon: Search, t: "بحث ذكى", d: "فلاتر دقيقة حسب المدينة، النوع، الغرض والسعر توصلك لعقارك بسرعة." },
    { icon: Headphones, t: "استشارة مجانية", d: "مستشار عقارى مخصص يرافقك من أول معاينة حتى توقيع العقد." },
    { icon: Sparkles, t: "عقارات مميزة", d: "محفظة منتقاة من الفلل والشقق والمشاريع فى أرقى المواقع." },
];

const Home = async ({ params }: { params: Promise<{ companyId: string }> }) => {
    const { companyId } = await params;
    return (
        <>
            <HomeHeader />
            <CardStatics companyId={companyId} />
            <Properties companyId={companyId} />
            {/* <section className="py-20  border-y border-[hsl(40_30%_25%/0.2)]">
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
            <section className="py-20">
                <div className="container mx-auto">
                    <div className="lux-card rounded-3xl p-10 md:p-14 text-center max-w-4xl mx-auto space-y-6">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
                            جاهز تبدأ رحلة <span className="gold-text">عقارك الجديد</span>؟
                        </h2>
                        <p className="text-[hsl(40_15%_82%)] max-w-2xl mx-auto leading-relaxed">
                            اترك بياناتك وسيتواصل معك مستشار عقارى خلال 24 ساعة لترتيب معاينة للعقارات المناسبة لك.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <Button size="lg" className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-14 px-8 hover:opacity-90">
                                <Link href="/contact">تواصل معنا</Link>
                            </Button>
                            <Button size="lg" variant="outline" className="h-14 px-8 bg-transparent border-[hsl(40_50%_50%/0.4)] text-white hover:bg-[hsl(40_70%_55%/0.1)] hover:text-[hsl(40_70%_60%)]">
                                <Link href="/properties">تصفح العقارات</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section> */}
        </>
    );
};

export default Home;