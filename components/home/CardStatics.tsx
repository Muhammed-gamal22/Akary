import React from 'react'
import {
    Building2, Users, Award, TrendingUp,
    LucideIcon,
} from "lucide-react";
import axios from 'axios';
const stats = [
    { icon: Building2, v: "+1,200", l: "عقار معروض" },
    { icon: Users, v: "+8,500", l: "عميل سعيد" },
    { icon: Award, v: "18", l: "سنة خبرة" },
    { icon: TrendingUp, v: "+3,400", l: "صفقة ناجحة" },
];

const CardStatics = async ({ companyId }: { companyId: string }) => {

    const staticsRes = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/website-settings/public/${companyId}`);
    // console.log(staticsRes)
    const statisticsData = staticsRes.data.websiteSettings?.statistics || {}
    const KEY_MAP: Record<keyof typeof statisticsData, {
        icon: LucideIcon; value: number; label: string
    }> = {
        property_for_sale: {
            icon: Building2,
            value: statisticsData.property_for_sale,
            label: "عقار معروض"
        },
        happy_customer: {
            icon: Users,
            value: statisticsData.happy_customer,
            label: "عميل سعيد"
        },
        year_of_experience: {
            icon: Award,
            value: statisticsData.year_of_experience,
            label: "سنة خبرة"
        },
        good_property_buy: {
            icon: TrendingUp,
            value: statisticsData.good_property_buy,
            label: "صفقة ناجحة"
        },
    }
    const ss = Object.values(KEY_MAP).map((item) => {
        return {
            icon: item.icon,
            value: item.value,
            label: item.label
        }
    })
    return (
        <section className="py-14 border-y border-[hsl(40_30%_25%/0.2)]">
            <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
                {ss.map((item, i) => (
                    <div key={i} className="text-center space-y-2">
                        <div className="w-12 h-12 mx-auto rounded-xl gold-gradient flex items-center justify-center">
                            <item.icon className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                        </div>
                        <p className="text-3xl font-heading font-bold text-white">{item.value}</p>
                        <p className="text-xs text-[hsl(40_10%_65%)]">{item.label}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default CardStatics