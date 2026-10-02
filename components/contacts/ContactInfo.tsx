import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getData } from '@/services/services';
import { ContactInfoInterface, SocialLinks } from '@/types';
const ContactInfo = ({ location, contactInfo, social_links }: {
    location: {
        lat: number;
        lng: number;
    };
    contactInfo: ContactInfoInterface;
    social_links: SocialLinks;
}) => {
    // const { data: resData } = useQuery({
    //     queryKey: ["website-settings", companyId],
    //     queryFn: () => getData(`/website-settings/public/${companyId}`),
    // });
    console.log(location?.lat, location?.lng)


    return (

        <div className="space-y-4">
            {[
                { icon: MapPin, title: "العنوان", desc: contactInfo?.address || "لا يوجد", action: null },
                {
                    icon: Phone, title: "الهاتف", desc: contactInfo?.phone || "لا يوجد",
                    action: `tel:${contactInfo?.phone}`
                },
                {
                    icon: MessageCircle, title: "واتساب",
                    desc: social_links?.whatsapp || "لا يوجد",
                    action: `https://wa.me/${social_links?.whatsapp?.replace(/\D/g, "")}`
                },
                {
                    icon: Mail, title: "البريد الإلكتروني",
                    desc: contactInfo?.email || "لا يوجد",
                    action: `mailto:${contactInfo?.email}`
                },
                // { icon: Clock, title: "ساعات العمل", desc: "السبت - الخميس: 9 صباحاً - 9 مساءً", action: null },
            ].map((it, i) => {
                const Wrapper: any = it.action ? "a" : "div";
                return (
                    <Wrapper
                        key={i}
                        href={it.action || undefined}
                        target={it.action?.startsWith("http") ? "_blank" : undefined}
                        rel={it.action?.startsWith("http") ? "noopener noreferrer" : undefined}
                        className={`block lux-card rounded-2xl p-6 flex items-start gap-4 ${it.action ? "hover:luxury-shadow transition-all cursor-pointer" : ""}`}
                    >
                        <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center shrink-0">
                            <it.icon className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                        </div>
                        <div>
                            <h3 className="font-heading font-bold text-white mb-1">{it.title}</h3>
                            <p className="text-sm text-[hsl(40_10%_65%)]">{it.desc}</p>
                        </div>
                    </Wrapper>
                );
            })}

            {/* Map */}
            <div className="lux-card rounded-2xl overflow-hidden h-64">
                <iframe
                    title="موقعنا"
                    src={`https://www.google.com/maps?q=${location?.lat},${location?.lng}&z=15&output=embed`}
                    className="w-full h-full grayscale-[30%] opacity-90"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>
        </div>
    )
}

export default ContactInfo