import type { Metadata } from "next";
import { ReactNode } from "react";
import SiteNavbar from "@/components/site/SiteNavbar";
import SiteFooter from "@/components/site/SiteFooter";
import WhatsAppFloat from "@/components/site/WhatsAppFloat";
import { cookies } from "next/headers";
import AuthHeader from "@/customs/AuthHeader";
import AuthFooter from "@/customs/AuthFooter";

type Props = {
    children: ReactNode;
    params: Promise<{
        companyId: string;
    }>;
};

export async function generateMetadata(
    { params }: { params: Promise<{ companyId: string }> }
): Promise<Metadata> {

    const { companyId } = await params;

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/website-settings/public/${companyId}`,
        {
            next: {
                revalidate: 60,
            },
        }
    );

    if (!res.ok) {
        return {
            title: "Real Estate",
            description: "Real Estate Website",
        };
    }

    const data = await res.json();

    const settings = data.websiteSettings;
    const { name } = data;

    return {
        title:
            name ||
            "Real Estate",

        description:
            settings?.seo_description ||
            settings?.hero_subtitle ||
            "Find your dream property",

        icons: {
            icon: settings?.logo?.url,
        },

        openGraph: {
            title:
                settings?.seo_title ||
                settings?.company_name ||
                "Real Estate",

            description:
                settings?.seo_description ||
                settings?.hero_subtitle,

            images: settings?.logo?.url
                ? [settings.logo.url]
                : [],
        },
    };
}

const SiteLayout = async ({
    children,
    params,
}: Props) => {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    const { companyId } = await params

    return (
        <div className="min-h-screen wrapper font-body">
            {token ? <AuthHeader companyId={companyId as string} /> : <SiteNavbar />}
            <main className={`${token ? "w-[90%] mx-auto mt-12" : ""}`}>
                {children}
            </main>
            {token ? <AuthFooter /> : <SiteFooter companyId={companyId as string} />}
            <WhatsAppFloat />
        </div>
    );
};

export default SiteLayout;