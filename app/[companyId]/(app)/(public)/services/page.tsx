import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Home, KeyRound, Building2, LineChart, Hammer, Handshake, Phone, CheckCircle2,
} from "lucide-react";
import axios from "axios";
import { ServiceItems } from "@/types";
import { realEstateIcons } from "@/constants";

// const services = [
//     {
//         i: Home,
//         t: "بيع العقارات",
//         d: "تسويق وبيع الفلل والشقق والأراضى مع تقييم سعرى دقيق وجولات معاينة منظّمة.",
//         points: ["تقييم مجانى للعقار", "تصوير احترافى وعرض مميز", "إتمام الإفراغ والتوثيق"],
//     },
//     {
//         i: KeyRound,
//         t: "الإيجار",
//         d: "إيجار سكنى وتجارى بعقود موثّقة، مع مطابقة سريعة بين المالك والمستأجر.",
//         points: ["عقود إيجار موثّقة", "تحصيل الإيجار ومتابعته", "معاينات مرنة"],
//     },
//     {
//         i: Building2,
//         t: "إدارة الأملاك",
//         d: "ندير عقارك بالكامل: الصيانة، التحصيل، المستأجرين والتقارير الشهرية.",
//         points: ["صيانة دورية وطارئة", "تقرير شهرى للمالك", "متابعة المستأجرين"],
//     },
//     {
//         i: LineChart,
//         t: "الاستشارات الاستثمارية",
//         d: "دراسة الفرص العقارية وحساب العائد المتوقع قبل ما تدفع ريال واحد.",
//         points: ["تحليل السوق والمنطقة", "حساب العائد على الاستثمار", "خطة دخول وخروج"],
//     },
//     {
//         i: Hammer,
//         t: "التطوير العقارى",
//         d: "نطوّر مشاريع سكنية متكاملة من الأرض حتى التسليم بمعايير تشطيب فاخرة.",
//         points: ["تصميم وإشراف هندسى", "متابعة نسب الإنجاز", "تسليم فى الموعد"],
//     },
//     {
//         i: Handshake,
//         t: "التمويل العقارى",
//         d: "نساعدك تختار أفضل عرض تمويل ونرتّب إجراءاته مع البنوك الشريكة.",
//         points: ["مقارنة عروض البنوك", "تجهيز المستندات", "متابعة حتى الموافقة"],
//     },
// ];

const steps = [
    { n: "01", t: "تواصل معنا", d: "اتصال أو رسالة واتساب وتحدّد احتياجك وميزانيتك." },
    { n: "02", t: "خيارات مختارة", d: "نرسل لك عقارات مطابقة لمواصفاتك خلال 24 ساعة." },
    { n: "03", t: "المعاينة", d: "زيارة ميدانية بصحبة مستشار متخصص فى المنطقة." },
    { n: "04", t: "الإتمام والتسليم", d: "التفاوض، العقد، الإفراغ، ثم متابعة بعد الاستلام." },
];

const Services = async ({ params }: { params: { companyId: string } }) => {
    const { companyId } = await params
    const servicesRes = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/website-settings/public/${companyId}`)
    const { services } = servicesRes.data.websiteSettings
    const { title, description, icon } = services
    const iconMap = Object.fromEntries(
        realEstateIcons.map(({ name, icon }) => [name, icon])
    );
    const Icon = iconMap[icon] || Building2;
    return (
        <>
            <section className="pt-32 pb-16 border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="w-[90%] mx-auto text-center max-w-3xl">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">خدماتنا</p>
                    <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-5">
                        {title}
                    </h1>
                    <p className="text-lg text-[hsl(40_15%_85%)] leading-relaxed">
                        {description}
                    </p>
                </div>
            </section>

            <section className="py-20">
                <div className="w-[90%] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.items.map((s: ServiceItems) => (
                        <div key={s.title} className="lux-card rounded-2xl p-7 hover:luxury-shadow transition-all">
                            <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-5">
                                <Icon className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                            </div>
                            <h3 className="font-heading font-bold text-xl text-white mb-2">{s.title}</h3>
                            <p className="text-sm text-[hsl(40_10%_65%)] leading-relaxed mb-4">{s.description}</p>
                            <ul className="space-y-2">
                                {s.features?.map((feat: { title: string }) => (
                                    <li key={feat.title} className="flex items-center gap-2 text-sm text-[hsl(40_15%_85%)]">
                                        <CheckCircle2 className="w-4 h-4 text-[hsl(40_70%_60%)] shrink-0" />
                                        {feat.title}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-20 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]">
                <div className="w-[90%] mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">كيف نعمل</p>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">أربع خطوات حتى المفتاح فى يدك</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {steps.map((s) => (
                            <div key={s.n} className="lux-card rounded-2xl p-6">
                                <p className="text-3xl font-heading font-bold gold-text mb-3">{s.n}</p>
                                <h3 className="font-heading font-bold text-white mb-2">{s.t}</h3>
                                <p className="text-sm text-[hsl(40_10%_65%)] leading-relaxed">{s.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 text-center">
                <div className="w-[90%] mx-auto max-w-2xl">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">محتاج مشورة قبل ما تقرر؟</h2>
                    <p className="text-[hsl(40_15%_85%)] mb-6">مستشارينا جاهزين يسمعوك ويقترحوا الأنسب لميزانيتك.</p>
                    <div className="flex flex-wrap gap-3 justify-center">

                        <Link className="flex flex-col items-center gap-1" href={'contact'}>
                            <Button size="lg" className="gold-gradient text-[hsl(220_30%_10%)] cursor-pointer font-semibold h-14 px-10">
                                <Phone className="w-4 h-4 ml-2" />
                                تواصل معنا
                            </Button>
                        </Link>
                        <Link href={'properties'}>
                            <Button size="lg" variant="outline" className="h-14 cursor-pointer px-10 gold-border text-[hsl(40_20%_88%)] bg-transparent">
                                تصفح العقارات
                            </Button>
                        </Link>

                    </div>
                </div>
            </section >
        </>
    );
};

export default Services;