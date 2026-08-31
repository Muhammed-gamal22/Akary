
import { Button } from "@/components/ui/button";
import {
    Building2, Users, BarChart3, Layers, Shield, Zap, MessageSquare, FileText,
    Bell, Calendar, MapPin, Camera, DollarSign, Workflow, Globe, Smartphone
} from "lucide-react";
import Link from "next/link";

const groups = [
    {
        title: "إدارة المخزون العقاري",
        items: [
            { i: Building2, t: "كتالوج العقارات", d: "أضف عقارات بصور ومستندات وخرائط، مع فلترة متقدمة." },
            { i: Layers, t: "المشاريع والوحدات", d: "أدر مشاريعك بمراحلها ووحداتها بشكل مرئى." },
            { i: MapPin, t: "خرائط تفاعلية", d: "اعرض عقاراتك جغرافياً واربطها بالمواقع." },
            { i: Camera, t: "مكتبة وسائط", d: "معرض صور وفيديوهات وجولات افتراضية لكل وحدة." },
        ],
    },
    {
        title: "المبيعات والعملاء",
        items: [
            { i: Users, t: "CRM متكامل", d: "إدارة العملاء المحتملين من أول اتصال حتى الصفقة." },
            { i: MessageSquare, t: "تكامل واتساب/إيميل", d: "تواصل مع العميل من داخل المنصة واحتفظ بكل السجل." },
            { i: DollarSign, t: "إدارة العقود والمدفوعات", d: "أنشئ عقوداً، فواتير، وأقساط بمتابعة تلقائية." },
            { i: Bell, t: "تنبيهات وتذكيرات", d: "لا تفوّت متابعة عميل أو تجديد عقد أبداً." },
        ],
    },
    {
        title: "الفريق والعمليات",
        items: [
            { i: Shield, t: "أدوار وصلاحيات", d: "تحكم دقيق بمن يشوف ويعدل، مع سجل نشاط مفصل." },
            { i: Workflow, t: "أتمتة سير العمل", d: "أتمتة المهام المتكررة وتوزيع الليدز على الفريق." },
            { i: Calendar, t: "تقويم ومواعيد", d: "جدولة المعاينات والاجتماعات مع مزامنة كاملة." },
            { i: FileText, t: "توثيق ومستندات", d: "أرشيف مركزي لكل عقود ومستندات الشركة." },
        ],
    },
    {
        title: "التحليلات والنمو",
        items: [
            { i: BarChart3, t: "لوحات مؤشرات ذكية", d: "تقارير حية لأداء المبيعات، الفريق والعقارات." },
            { i: Zap, t: "أداء عالٍ", d: "منصة سريعة تعمل بسلاسة مع آلاف العقارات." },
            { i: Globe, t: "موقع عام لشركتك", d: "صفحة عامة أنيقة تعرض عقاراتك مباشرة للعملاء." },
            { i: Smartphone, t: "متجاوب بالكامل", d: "استخدم عقارى من الموبايل والتابلت بنفس الجودة." },
        ],
    },
];

const Features = () => {
    return (
        <>
            <section className="pt-32 pb-16 border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto text-center max-w-3xl">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">المميزات</p>
                    <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-5">كل ما تحتاجه شركتك<br /><span className="gold-text">فى منصة واحدة</span></h1>
                    <p className="text-lg text-[hsl(40_15%_85%)]">صممنا عقارى بناءً على تجربة مئات الشركات العقارية لتقديم أدوات تحل مشاكل الشغل اليومى.</p>
                </div>
            </section>

            {
                groups.map((g, gi) => (
                    <section key={gi} className={`py-20 ${gi % 2 === 1 ? "bg-[hsl(220_30%_5%)]" : ""}`}>
                        <div className="container mx-auto">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-10">{g.title}</h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {g.items.map((it, i) => (
                                    <div key={i} className="lux-card rounded-2xl p-6 hover:luxury-shadow transition-all group">
                                        <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                            <it.i className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                                        </div>
                                        <h3 className="font-heading font-bold text-white mb-2">{it.t}</h3>
                                        <p className="text-sm text-[hsl(40_10%_65%)] leading-relaxed">{it.d}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                ))
            }

            <section className="py-20 border-t border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">جرّب كل هذا مجاناً 14 يوم</h2>
                    <p className="text-[hsl(40_15%_85%)] mb-6">بدون بطاقة ائتمان، وبتفعيل فورى.</p>
                    <Button asChild size="lg" className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-14 px-10">
                        <Link href="/signup">ابدأ الآن</Link>
                    </Button>
                </div>
            </section>
        </>
    );
};

export default Features;