import Link from "next/link";
import { Building2, Mail, Phone, MapPin } from "lucide-react";
import axios from "axios";
import Image from "next/image";

const SiteFooter = async ({
  companyId
}: {
  companyId: string
}) => {
  const resData = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/website-settings/public/${companyId}`)
  const logo = resData?.data?.websiteSettings?.logo?.url;
  const { contact_info } = resData?.data?.websiteSettings;
  const { name } = resData?.data;

  return (
    <footer className="text-lux-muted border-t border-lux-border/20">
      <div className="container mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="space-y-4  flex items-center justify-start lg:col-span-2">
            <div className="flex justify-start   items-center gap-3">
              {!logo && <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center luxury-shadow">
                <Building2 color="black" />
              </div>}
              {logo && <Image
                width={40}
                height={40}
                src={logo}
                alt="Logo"
                className="w-10 h-10 rounded-full object-cover" />}
              <div>
                <h3 className="font-heading font-bold text-xl">{name}</h3>
                {/* <p className="text-[10px] tracking-[0.2em] uppercase gold-text font-semibold">REAL ESTATE SAAS</p> */}
              </div>
            </div>
            {/* <p className="text-sm leading-relaxed text-lux-muted-dim max-w-md">
              منصة SaaS متكاملة تساعد الشركات العقارية على إدارة العقارات والمشاريع والوحدات والعملاء المحتملين والمبيعات من مكان واحد.
            </p> */}
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-5">المنتج</h4>
            <ul className="space-y-3 text-sm">
              {[
                { to: "/features", l: "المميزات" },
                { to: "/pricing", l: "الأسعار" },
                { to: "/customers", l: "قصص العملاء" },
                { to: "/signup", l: "ابدأ تجربة مجانية" },
              ].map((it) => (
                <li key={it.to}>
                  <Link href={it.to} className="hover:text-lux-gold transition-colors">{it.l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-5">الموارد</h4>
            <ul className="space-y-3 text-sm">
              {[
                { to: "/resources", l: "المدونة" },
                { to: "/faq", l: "الأسئلة الشائعة" },
                { to: "/about", l: "من نحن" },
                { to: "/contact", l: "تواصل معنا" },
              ].map((it) => (
                <li key={it.to}>
                  <Link href={it.to} className="hover:text-lux-gold transition-colors">{it.l}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-white mb-5">تواصل معنا</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-lux-gold mt-1 shrink-0" />
                <span>{contact_info?.address || "لا يوجد"}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-lux-gold" />
                <span dir="ltr">{contact_info?.phone || "لا يوجد"}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-lux-gold" />
                <span>{contact_info?.email || "لا يوجد"}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-lux-border/20 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-lux-muted-subtle">
          <p>© {new Date().getFullYear()} عقاري SaaS. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-lux-gold">سياسة الخصوصية</a>
            <a href="#" className="hover:text-lux-gold">الشروط والأحكام</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
