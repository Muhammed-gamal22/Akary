import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Target, Heart, Compass, Award, Users, ShieldCheck } from "lucide-react";
import axios from "axios";
import Story from "@/components/about/Story";
import OurMission from "@/components/about/our-mission";
import OurValues from "@/components/about/our-values";
import Team from "@/components/about/Teams";
import { TeamInterface } from "@/types";
import Teams from "@/components/about/Teams";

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
    const { websiteSettings } = resData.data
    const { about } = websiteSettings
    const { title, description } = about
    const usersRes = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/public/${companyId}`)
    const teams = usersRes.data.users || [];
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

            <Story companyId={companyId} websiteSettings={websiteSettings} />
            <OurMission />
            <OurValues values={values} />
            <Teams teams={teams} />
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