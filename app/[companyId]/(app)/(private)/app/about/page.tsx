"use client"
import Link from "next/link";
import { Award, Users, Building2, ShieldCheck, Target, Sparkles, Phone } from "lucide-react";
import BrowseShell from "@/components/app/BrowseShell";
import { useActiveCompany } from "@/components/app/browseUi";
import { useParams } from "next/navigation";

const values = [
    { icon: ShieldCheck, title: "الشفافية", desc: "بيانات دقيقة لكل عقار: المساحة، السعر، والحالة بدون مفاجآت." },
    { icon: Target, title: "الاحترافية", desc: "فريق مبيعات متخصص يرافقك من المعاينة حتى التعاقد." },
    { icon: Sparkles, title: "الجودة", desc: "انتقاء عقارات ومشاريع بمعايير تشطيب ومواقع مميزة." },
];

const BrowseAbout = () => {
    const { company, data } = useActiveCompany();
    const { companyId } = useParams()

    return (
        <>
            <div className="grid gap-5 md:grid-cols-3">
                {values.map((v) => (
                    <div key={v.title} className="lux-card rounded-2xl p-6">
                        <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-5">
                            <v.icon className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                        </div>
                        <h3 className="font-heading font-bold text-lg text-[hsl(40_30%_95%)] mb-2">{v.title}</h3>
                        <p className="text-sm text-[hsl(40_15%_72%)] leading-relaxed">{v.desc}</p>
                    </div>
                ))}
            </div>

            <div className="lux-card rounded-2xl p-8">
                <h3 className="font-heading font-bold text-xl text-[hsl(40_30%_95%)] mb-4">قصتنا</h3>
                <p className="text-sm text-[hsl(40_15%_75%)] leading-relaxed max-w-3xl">
                    {company?.name} تعمل فى تطوير وتسويق العقارات بمحفظة تضم {data.properties.length} عقاراً و{data.projects.length} مشروعاً
                    تطويرياً. نجمع بين خبرة السوق وأدوات إدارة حديثة تتيح لنا متابعة كل وحدة وكل عميل بدقة، لنقدّم تجربة
                    شراء واضحة ومريحة من أول زيارة حتى تسليم المفتاح.
                </p>
                {company?.commercialRegister && (
                    <p className="text-xs text-[hsl(40_15%_60%)] mt-5">السجل التجارى: <span dir="ltr">{company.commercialRegister}</span></p>
                )}
            </div>

            {
                data.users.length > 0 && (
                    <section>
                        <h3 className="font-heading font-bold text-xl text-[hsl(40_30%_95%)] mb-5">فريق العمل</h3>
                        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                            {data.users.slice(0, 8).map((u) => (
                                <div key={u.id} className="lux-card rounded-2xl p-6 text-center">
                                    <div className="w-16 h-16 mx-auto rounded-full gold-gradient flex items-center justify-center font-heading font-bold text-xl text-[hsl(220_30%_10%)] mb-4">
                                        {u.name.charAt(0)}
                                    </div>
                                    <p className="font-heading font-bold text-[hsl(40_30%_95%)]">{u.name}</p>
                                    <p className="text-xs gold-text mt-1">{u.role}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )
            }

            <div className="grid gap-5 md:grid-cols-3">
                {[
                    { icon: Building2, label: "محفظة عقارية", value: `${data.properties.length}+ عقار` },
                    { icon: Users, label: "عملاء مهتمون", value: `${data.leads.length}+ عميل` },
                    { icon: Award, label: "باقة المنصة", value: company?.plan ?? "—" },
                ].map((s) => (
                    <div key={s.label} className="lux-card rounded-2xl p-6 flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center shrink-0">
                            <s.icon className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                        </div>
                        <div>
                            <p className="font-heading font-bold text-[hsl(40_30%_95%)]">{s.value}</p>
                            <p className="text-xs text-[hsl(40_15%_65%)] mt-0.5">{s.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="lux-card rounded-2xl p-10 text-center">
                <h3 className="font-heading font-bold text-2xl text-[hsl(40_30%_95%)] mb-3">مستعد لخطوتك القادمة؟</h3>
                <p className="text-sm text-[hsl(40_15%_72%)] mb-6">حدّد موعد معاينة وسيتواصل معك فريقنا خلال ساعات.</p>
                <div className="flex flex-wrap gap-3 justify-center">
                    <Link href={`/${companyId}/app/contact`} className="px-7 h-12 rounded-full gold-gradient text-[hsl(220_30%_10%)] font-semibold flex items-center gap-2 hover:opacity-90">
                        <Phone className="w-4 h-4" /> اطلب معاينة
                    </Link>
                    <Link href={`/${companyId}/app/properties`} className="px-7 h-12 rounded-full border border-[hsl(40_30%_25%/0.5)] text-[hsl(40_20%_88%)] flex items-center hover:border-[hsl(40_65%_55%/0.7)]">
                        تصفح العقارات
                    </Link>
                </div>
            </div>
        </>

    );
};

export default BrowseAbout;