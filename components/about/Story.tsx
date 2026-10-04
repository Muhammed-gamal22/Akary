import { websiteSettingsProps } from '@/types'
import React from 'react'
import { Button } from '../ui/button'
import Link from 'next/link';


const Story = ({ companyId, websiteSettings }: {
    companyId: string;
    websiteSettings: websiteSettingsProps;
}) => {
    const { about, story, statistics } = websiteSettings
    const { year_of_establishment, happy_customer, property_for_sale,
        good_property_buy } = statistics
    const { title: storyTitle,
        description: storyDescription, subtitle: storySubtitle } = story
    return (
        < section className="py-20" >
            <div className="w-[90%] 
            mx-auto grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-5">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold">قصتنا</p>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">{storyTitle}</h2>
                    <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                        {storySubtitle}
                    </p>
                    <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                        {storyDescription}
                    </p>
                    <Button className="gold-gradient text-[hsl(220_30%_10%)] font-semibold">
                        <Link href={`/${companyId}/properties`}>تصفح عقاراتنا</Link>
                    </Button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    {[
                        { v: year_of_establishment, l: "سنة التأسيس" },
                        { v: `+ ${property_for_sale}`, l: "عقار معروض" },
                        { v: `+ ${good_property_buy}`, l: "صفقة ناجحة" },
                        { v: `+ ${happy_customer}`, l: "عميل سعيد" },
                    ].map((s, i) => (
                        <div key={i} className="rounded-2xl p-6 text-center">
                            <p className="text-xl md:text-4xl font-heading font-bold gold-text">{s.v}</p>
                            <p className="text-xs md:text-sm text-[hsl(40_10%_65%)] mt-2">{s.l}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section >
    )
}

export default Story