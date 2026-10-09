"use client";
import Link from "next/link";
import { Heart, Scale, X, MapPin } from "lucide-react";
import BrowseShell from "@/components/app/BrowseShell";
import { PropertyCard, EmptyState, fmtPrice, useActiveCompany } from "@/components/app/browseUi";
import { useBrowse } from "@/contexts/BrowseContext";
import { useParams } from "next/navigation";

const BrowseFavorites = () => {
    const { company, data } = useActiveCompany();
    const { favorites, compare, toggleCompare, clearCompare, requests } = useBrowse();
    const { companyId } = useParams();
    const favList = data.properties.filter((p) => favorites.includes(p.id));
    const cmpList = data.properties.filter((p) => compare.includes(p.id));
    const rows: { label: string; get: (p: (typeof data.properties)[number]) => string }[] = [
        { label: "السعر (ر.س)", get: (p) => `${fmtPrice(p.price)}` },
        { label: "الموقع", get: (p) => p.location },
        { label: "النوع", get: (p) => p.type },
        { label: "الحالة", get: (p) => p.status },
        { label: "المساحة (م²)", get: (p) => String(p.area) },
        { label: "غرف النوم", get: (p) => String(p.beds || "—") },
        { label: "الحمامات", get: (p) => String(p.baths || "—") },
        { label: "سعر المتر", get: (p) => Math.round(p.price / Math.max(p.area, 1)).toLocaleString("ar-SA") },
    ];

    return (
        <>
            {/* Comparison */}
            <section>
                <div className="flex items-center justify-between mb-5">
                    <h3 className="font-heading font-bold text-xl text-[hsl(40_30%_95%)] flex items-center gap-2">
                        <Scale className="w-5 h-5 text-[hsl(40_70%_60%)]" /> المقارنة
                    </h3>
                    {cmpList.length > 0 && (
                        <button onClick={clearCompare} className="text-xs text-[hsl(40_70%_60%)] hover:underline">مسح المقارنة</button>
                    )}
                </div>
                {cmpList.length === 0 ? (
                    <EmptyState
                        title="لا يوجد عقارات فى المقارنة"
                        hint="اضغط على أيقونة الميزان فى أى عقار لإضافته للمقارنة (حتى ٣ عقارات)."
                        action={
                            <Link href={`/${companyId}/app/properties`} className="inline-flex px-6 h-11 items-center rounded-full gold-gradient text-[hsl(220_30%_10%)] 
                            font-semibold">
                                تصفح العقارات
                            </Link>
                        }
                    />
                ) : (
                    <div className="lux-card rounded-2xl overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-[hsl(40_30%_25%/0.25)]">
                                    <th className="p-4 text-right text-xs text-[hsl(40_15%_65%)] font-normal w-40">البيان</th>
                                    {cmpList.map((p) => (
                                        <th key={p.id} className="p-4 text-right min-w-[200px]">
                                            <div className="flex items-start justify-between gap-2">
                                                <div>
                                                    <div className="h-24 w-full rounded-lg overflow-hidden mb-3">
                                                        <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover" />
                                                    </div>
                                                    <Link href={`/${companyId}/app/properties/${p.id}`} className="font-heading font-bold text-[hsl(40_30%_95%)] hover:text-[hsl(40_70%_60%)]">
                                                        {p.title}
                                                    </Link>
                                                </div>
                                                <button onClick={() => toggleCompare(p.id)} className="text-[hsl(40_15%_60%)] hover:text-red-400" aria-label="إزالة">
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((r) => (
                                    <tr key={r.label} className="border-b border-[hsl(40_30%_25%/0.15)] last:border-0">
                                        <td className="p-4 text-xs text-[hsl(40_15%_65%)]">{r.label}</td>
                                        {cmpList.map((p) => (
                                            <td key={p.id} className="p-4 text-[hsl(40_25%_90%)]">{r.get(p)}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
            {/* Favorites */}
            <section>
                <h3 className="font-heading font-bold text-xl text-[hsl(40_30%_95%)] mb-5 flex items-center gap-2">
                    <Heart className="w-5 h-5 text-[hsl(40_70%_60%)]" /> عقاراتك المفضلة
                </h3>
                {favList.length === 0 ? (
                    <EmptyState
                        title="قائمة المفضلة فارغة"
                        hint="احفظ العقارات التى تعجبك للرجوع إليها بسرعة."
                        action={
                            <Link href="/app/properties" className="inline-flex px-6 h-11 items-center rounded-full gold-gradient text-[hsl(220_30%_10%)] font-semibold">
                                تصفح العقارات
                            </Link>
                        }
                    />
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {favList.map((p) => <PropertyCard key={p.id} p={p} />)}
                    </div>
                )}
            </section>
            {/* Requests */}
            {requests.length > 0 && (
                <section>
                    <h3 className="font-heading font-bold text-xl text-[hsl(40_30%_95%)] mb-5">طلبات المعاينة</h3>
                    <div className="space-y-3">
                        {requests.map((r) => (
                            <div key={r.id} className="lux-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <p className="font-semibold text-sm text-[hsl(40_30%_95%)]">{r.targetTitle}</p>
                                    <p className="text-xs text-[hsl(40_15%_65%)] mt-1 flex items-center gap-2">
                                        <MapPin className="w-3 h-3 text-[hsl(40_70%_60%)]" />
                                        {r.kind} · {r.date || "بدون موعد"} {r.time} · أُرسل {r.createdAt}
                                    </p>
                                </div>
                                <span className="px-3 py-1 rounded-full text-xs bg-amber-500/15 text-amber-400 border border-amber-500/30">{r.status}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </>
    );
};

export default BrowseFavorites;