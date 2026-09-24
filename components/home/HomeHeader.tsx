"use client";
import React, { useState } from 'react'
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import heroVilla from "@/assets/hero-villa.jpg";
import Image from 'next/image';
import {
    Search, MapPin, Sparkles,
} from "lucide-react";
import { useQuery } from '@tanstack/react-query';
import { getData } from '@/services/services';
import CustomLoader from '@/customs/CustomLoader';
const HomeHeader = () => {
    const router = useRouter();
    const { companyId } = useParams()
    const [q, setQ] = useState("");
    const [city, setCity] = useState("جميع المدن");
    const [type, setType] = useState("جميع الأنواع");
    const submitSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (q.trim()) params.set("q", q.trim());
        if (city !== "جميع المدن") params.set("city", city);
        if (type !== "جميع الأنواع") params.set("type", type);
        router.push(`/properties${params.toString() ? `?${params}` : ""}`);
    };


    const { data: websiteSettingsRes, isLoading } = useQuery({
        queryKey: [companyId],
        queryFn: () => getData(`website-settings/public/${companyId}`),
        enabled: !!companyId
    })

    if (isLoading) {
        return (
            <div className="fixed inset-0 z-[99999] flex h-screen w-screen items-center justify-center bg-black/30 backdrop-blur-sm">
                <CustomLoader />
            </div>
        );
    }
    const heroTitle = websiteSettingsRes?.websiteSettings?.hero?.title;
    const heroSubtitle = websiteSettingsRes?.websiteSettings?.hero?.subtitle;
    const heroImage = websiteSettingsRes?.websiteSettings?.hero?.background_image?.url

    const selectCls =
        "h-12 rounded-xl bg-lux-surface-dark border border-lux-border/35 px-4 text-sm text-lux-text outline-none focus:border-lux-gold/60";
    return (
        <section className="relative min-h-[92vh] flex items-center overflow-hidden pt-20">
            <Image
                fill
                src={heroImage || "/Logo"}
                alt="فيلا فاخرة معروضة للبيع فى الرياض"
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-lux-bg-darker/95 via-lux-bg-darker/80 to-lux-bg-darker/55" />

            <div className="container mx-auto relative z-10 py-20">
                <div className="max-w-3xl space-y-6 animate-fade-up">
                    {/* <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border gold-border bg-lux-bg-darker/50 backdrop-blur-sm">
                        <Sparkles className="w-4 h-4 text-lux-gold" />
                        <span className="text-xs tracking-widest gold-text font-semibold">أرقى العقارات فى المملكة</span>
                    </div> */}
                    <h1 className="text-4xl md:text-6xl text-white font-heading font-bold leading-tight text-balance">
                        {heroTitle} {/* ابحث عن <span className="gold-text">منزل أحلامك</span> بين أفخم العقارات */}
                    </h1>
                    <p className="text-lg text-lux-muted leading-relaxed max-w-2xl">
                        {heroSubtitle} {/* فلل، شقق، بنتهاوس ومشاريع تطويرية فى الرياض وجدة والدمام — مع مستشار عقارى يرافقك خطوة بخطوة. */}
                    </p>
                    {/* <form onSubmit={submitSearch} className="lux-card rounded-2xl p-4 grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto] mt-4">
                        <div className="flex items-center gap-2 h-12 rounded-xl bg-lux-surface-dark border border-lux-border/35 px-4">
                            <Search className="w-4 h-4 text-lux-muted-dim" />
                            <input
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                placeholder="ابحث باسم العقار أو الحى..."
                                className="bg-transparent outline-none text-sm w-full text-lux-text placeholder:text-lux-muted-subtle"
                            />
                        </div>
                        <select value={city} onChange={(e) => setCity(e.target.value)} className={selectCls}>
                            {["جميع المدن", "الرياض", "جدة", "الدمام"].map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <select value={type} onChange={(e) => setType(e.target.value)} className={selectCls}>
                            {["جميع الأنواع", "فيلا", "شقة", "بنتهاوس", "مكتب"].map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                        <Button type="submit" className="h-12 px-7 gold-gradient text-lux-text-dark font-semibold hover:opacity-90">
                            ابحث
                        </Button>
                    </form> */}
                </div>
            </div>
        </section>
    )
}

export default HomeHeader