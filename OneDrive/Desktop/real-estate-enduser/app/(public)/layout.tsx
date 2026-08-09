import { ReactNode } from "react";
import SiteNavbar from "@/components/site/SiteNavbar";
import SiteFooter from "@/components/site/SiteFooter";
import WhatsAppFloat from "@/components/site/WhatsAppFloat";

const SiteLayout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="min-h-screen bg-[hsl(220_30%_7%)] text-[hsl(40_30%_95%)] font-body">
            <SiteNavbar />
            <main>{children}</main>
            <SiteFooter />
            <WhatsAppFloat />
        </div>
    );
};

export default SiteLayout;