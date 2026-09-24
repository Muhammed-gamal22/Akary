import ContactInfo from "@/components/contacts/ContactInfo";
import LeadForm from "@/components/site/LeadForm";
import axios from "axios";
const Contact = async ({ params }: { params: { companyId: string } }) => {
    const { companyId } = await params;
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/website-settings/public/${companyId}`)
    const { social_links, contact_info } = res.data.websiteSettings
    const { location } = res.data
    console.log(res.data)

    return (
        <>
            <section className="pt-32 pb-12 border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto text-center max-w-3xl">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-4">تواصل معنا</p>
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">دعنا نبدأ <span className="gold-text">رحلتك</span></h1>
                    <p className="text-lg text-[hsl(40_15%_85%)] leading-relaxed">
                        فريقنا جاهز للإجابة على استفساراتك ومساعدتك في إيجاد العقار المثالي.
                    </p>
                </div>
            </section>
            <section className="py-16">
                <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div className="lux-card rounded-2xl p-8 md:p-10">
                        <h2 className="text-2xl font-heading font-bold text-white mb-2">أرسل لنا رسالة</h2>
                        <p className="text-sm text-[hsl(40_10%_65%)] mb-6">سنرد عليك خلال 24 ساعة</p>
                        <LeadForm />
                    </div>
                    <ContactInfo location={location} contactInfo={contact_info} social_links={social_links} />
                </div>
            </section>
        </>
    );
};

export default Contact;