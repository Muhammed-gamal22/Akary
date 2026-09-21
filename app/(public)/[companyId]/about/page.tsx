import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Target, Heart, Compass, Award, Users, ShieldCheck } from "lucide-react";
import axios from "axios";

const values = [
    { i: Heart, t: "العميل أولاً", d: "مستشار عقارى مخصص يرافقك من أول معاينة حتى تسليم المفاتيح." },
    { i: ShieldCheck, t: "توثيق كامل", d: "كل عقار مراجَع من فريقنا القانونى قبل عرضه عليك." },
    { i: Compass, t: "شفافية فى السعر", d: "أسعار معلنة بدون عمولات مخفية أو مفاجآت فى العقد." },
    { i: Award, t: "جودة منتقاة", d: "محفظة مختارة من الفلل والشقق والمشاريع فى أرقى المواقع." },
];

const team = [
    { n: "أحمد المنصور", r: "المؤسس والمدير العام" },
    { n: "سارة الحربى", r: "مديرة المبيعات" },
    { n: "محمد العتيبى", r: "مدير المشاريع" },
    { n: "نورة القحطانى", r: "مديرة خدمة العملاء" },
];

const About = async ({ params }: { params: { companyId: string } }) => {
    const { companyId } = await params
    const resData = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/website-settings/public/${companyId}`)
    const { name, websiteSettings } = resData.data
    const { about, story } = websiteSettings
    const { title, description } = about
    const { title: storyTitle, description: storyDescription, subtitle: storySubtitle } = story
    return (
        <>
            <section className="pt-32 pb-16 border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto text-center max-w-3xl">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">من نحن</p>
                    <h1 className="text-5xl md:text-6xl font-heading font-bold text-lux-text mb-5">
                        {title}
                    </h1>
                    <p className="text-lg text-[hsl(40_15%_85%)] leading-relaxed">
                        {description}
                    </p>
                </div>
            </section>

            {/* Story */}
            <section className="py-20">
                <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-5">
                        <p className="text-xs tracking-widest uppercase gold-text font-semibold">قصتنا</p>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">{storyTitle}</h2>
                        <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                            {storySubtitle}
                        </p>
                        <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                            {storyDescription}
                        </p>
                        <Button className="gold-gradient text-[hsl(220_30%_10%)] font-semibold">
                            <Link href="/properties">تصفح عقاراتنا</Link>
                        </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { v: "2008", l: "سنة التأسيس" },
                            { v: "+1,200", l: "عقار معروض" },
                            { v: "+3,400", l: "صفقة ناجحة" },
                            { v: "+8,500", l: "عميل سعيد" },
                        ].map((s, i) => (
                            <div key={i} className="rounded-2xl p-6 text-center">
                                <p className="text-4xl font-heading font-bold gold-text">{s.v}</p>
                                <p className="text-sm text-[hsl(40_10%_65%)] mt-2">{s.l}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20  border-y border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto grid md:grid-cols-2 gap-6">
                    <div className=" rounded-2xl p-8">
                        <Target className="w-10 h-10 text-[hsl(40_70%_60%)] mb-4" />
                        <h3 className="text-2xl font-heading font-bold text-white mb-3">رسالتنا</h3>
                        <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                            نساعد كل عميل يلاقى العقار المناسب لاحتياجه وميزانيته، بتجربة واضحة وموثّقة من المعاينة حتى الإفراغ.
                        </p>
                    </div>
                    <div className=" rounded-2xl p-8">
                        <Compass className="w-10 h-10 text-[hsl(40_70%_60%)] mb-4" />
                        <h3 className="text-2xl font-heading font-bold text-white mb-3">رؤيتنا</h3>
                        <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                            أن نكون الاسم الأول اللى يفكر فيه العميل عند البحث عن سكن أو استثمار عقارى فى المملكة.
                        </p>
                    </div>
                </div>
            </section>
            <section className="py-20">
                <div className="container mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">قيمنا</p>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">ما يميّز تعاملنا</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((v, i) => (
                            <div key={i} className="rounded-2xl p-6 hover:luxury-shadow transition-all">
                                <v.i className="w-8 h-8 text-[hsl(40_70%_60%)] mb-4" />
                                <h3 className="font-heading font-bold text-white mb-2">{v.t}</h3>
                                <p className="text-sm text-[hsl(40_10%_65%)] leading-relaxed">{v.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20  border-y border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <Users className="w-10 h-10 text-[hsl(40_70%_60%)] mx-auto mb-3" />
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">فريق العمل</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        {team.map((m) => (
                            <div key={m.n} className="text-center">
                                <div className="w-24 h-24 rounded-full gold-gradient mx-auto mb-4 flex items-center justify-center text-3xl font-heading font-bold text-[hsl(220_30%_10%)]">
                                    {m.n.split(" ")[0][0]}
                                </div>
                                <p className="font-heading font-bold text-white">{m.n}</p>
                                <p className="text-xs gold-text mt-1">{m.r}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 text-center">
                <div className="container mx-auto max-w-2xl">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">جاهز تشوف عقارك؟</h2>
                    <p className="text-[hsl(40_15%_85%)] mb-6">احجز معاينة مجانية مع أحد مستشارينا فى الوقت اللى يناسبك.</p>
                    <Button size="lg" className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-14 px-10">
                        <Link href="/contact">احجز معاينة مجانية</Link>
                    </Button>
                </div>
            </section>
        </>
    );
};

export default About;