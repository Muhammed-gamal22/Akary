import SiteLayout from "@/app/(public)/layout";
import { Button } from "@/components/ui/button";
import { Target, Heart, Compass, Award, Users, Rocket } from "lucide-react";
import Link from "next/link";

const values = [
    { i: Heart, t: "قرب من العميل", d: "بنبنى المنتج مع عملاءنا، ونسمع ملاحظاتهم أسبوعياً." },
    { i: Compass, t: "شفافية كاملة", d: "أسعار واضحة، تحديثات علنية، وقنوات دعم مفتوحة." },
    { i: Rocket, t: "شغف بالتحسين", d: "بنطلق ميزات جديدة كل أسبوع بناءً على بيانات حقيقية." },
    { i: Award, t: "جودة بلا تنازلات", d: "أمان، سرعة وتصميم أنيق فى كل تفصيلة." },
];

const team = [
    { n: "أحمد المنصور", r: "المؤسس والرئيس التنفيذى" },
    { n: "سارة الحربى", r: "مديرة المنتج" },
    { n: "محمد العتيبى", r: "رئيس الهندسة" },
    { n: "نورة القحطانى", r: "مديرة نجاح العملاء" },
];

const About = () => {
    return (
        <SiteLayout>
            <section className="pt-32 pb-16 border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto text-center max-w-3xl">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">من نحن</p>
                    <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-5">
                        نبنى مستقبل <span className="gold-text">التقنية العقارية</span> العربية
                    </h1>
                    <p className="text-lg text-[hsl(40_15%_85%)] leading-relaxed">
                        عقارى منصة SaaS سعودية، مهمتها تمكين الشركات العقارية بأدوات عالمية المستوى، مصممة لواقع السوق العربى.
                    </p>
                </div>
            </section>

            {/* Story */}
            <section className="py-20">
                <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-5">
                        <p className="text-xs tracking-widest uppercase gold-text font-semibold">قصتنا</p>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">من فكرة إلى منصة تخدم مئات الشركات</h2>
                        <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                            بدأت عقارى عام 2022 بعد ما لاحظنا أن الشركات العقارية بتستخدم أدوات مبعثرة (Excel، واتساب، ورق) لإدارة عمليات معقدة.
                            فقررنا نبنى منصة عربية أصيلة، تجمع كل هذه الأدوات فى مكان واحد أنيق وقوى.
                        </p>
                        <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                            اليوم، تخدم عقارى أكثر من 250 شركة عقارية فى المملكة والخليج، وبتدير معهم آلاف العقارات ومئات آلاف العملاء المحتملين.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { v: "2022", l: "تأسست" },
                            { v: "+250", l: "شركة" },
                            { v: "+45K", l: "عقار مُدار" },
                            { v: "99.9%", l: "وقت تشغيل" },
                        ].map((s, i) => (
                            <div key={i} className="lux-card rounded-2xl p-6 text-center">
                                <p className="text-4xl font-heading font-bold gold-text">{s.v}</p>
                                <p className="text-sm text-[hsl(40_10%_65%)] mt-2">{s.l}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="py-20 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto grid md:grid-cols-2 gap-6">
                    <div className="lux-card rounded-2xl p-8">
                        <Target className="w-10 h-10 text-[hsl(40_70%_60%)] mb-4" />
                        <h3 className="text-2xl font-heading font-bold text-white mb-3">رسالتنا</h3>
                        <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                            تمكين كل شركة عقارية عربية من إدارة أعمالها باحترافية عالمية، من خلال منصة سهلة، آمنة، وبتكلفة مناسبة.
                        </p>
                    </div>
                    <div className="lux-card rounded-2xl p-8">
                        <Compass className="w-10 h-10 text-[hsl(40_70%_60%)] mb-4" />
                        <h3 className="text-2xl font-heading font-bold text-white mb-3">رؤيتنا</h3>
                        <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                            أن نكون المنصة العقارية رقم واحد فى المنطقة العربية بحلول 2030، ونساهم فى رقمنة القطاع بالكامل.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20">
                <div className="container mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">قيمنا</p>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">ما يقودنا كل يوم</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((v, i) => (
                            <div key={i} className="lux-card rounded-2xl p-6 hover:luxury-shadow transition-all">
                                <v.i className="w-8 h-8 text-[hsl(40_70%_60%)] mb-4" />
                                <h3 className="font-heading font-bold text-white mb-2">{v.t}</h3>
                                <p className="text-sm text-[hsl(40_10%_65%)] leading-relaxed">{v.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <Users className="w-10 h-10 text-[hsl(40_70%_60%)] mx-auto mb-3" />
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">قيادة عقارى</h2>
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
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">انضم لرحلتنا</h2>
                    <p className="text-[hsl(40_15%_85%)] mb-6">جرب المنصة اللى بتغيّر شكل الشركات العقارية.</p>
                    <Button asChild size="lg" className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-14 px-10">
                        <Link href="/signup">ابدأ التجربة المجانية</Link>
                    </Button>
                </div>
            </section>
        </SiteLayout>
    );
};

export default About;