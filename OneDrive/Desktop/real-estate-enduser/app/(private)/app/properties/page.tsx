"use client"
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import BrowseShell from "@/components/app/BrowseShell";
import { PropertyCard, EmptyState, useActiveCompany } from "@/components/app/browseUi";

const SORTS = [
    { id: "newest", label: "الأحدث" },
    { id: "priceAsc", label: "السعر: الأقل أولاً" },
    { id: "priceDesc", label: "السعر: الأعلى أولاً" },
    { id: "areaDesc", label: "المساحة: الأكبر أولاً" },
];

const BrowseProperties = () => {
    const { company, data } = useActiveCompany();
    const [q, setQ] = useState("");
    const [type, setType] = useState("الكل");
    const [status, setStatus] = useState("الكل");
    const [maxPrice, setMaxPrice] = useState("");
    const [minArea, setMinArea] = useState("");
    const [sort, setSort] = useState("newest");
    const [showFilters, setShowFilters] = useState(true);

    const types = useMemo(() => ["الكل", ...Array.from(new Set(data.properties.map((p) => p.type)))], [data.properties]);

    const list = useMemo(() => {
        let out = data.properties.filter((p) => {
            const t = q.trim();
            if (t && !(`${p.title} ${p.location} ${p.type}`.includes(t))) return false;
            if (type !== "الكل" && p.type !== type) return false;
            if (status !== "الكل" && p.status !== status) return false;
            if (maxPrice && p.price > Number(maxPrice)) return false;
            if (minArea && p.area < Number(minArea)) return false;
            return true;
        });
        if (sort === "priceAsc") out = [...out].sort((a, b) => a.price - b.price);
        if (sort === "priceDesc") out = [...out].sort((a, b) => b.price - a.price);
        if (sort === "areaDesc") out = [...out].sort((a, b) => b.area - a.area);
        return out;
    }, [data.properties, q, type, status, maxPrice, minArea, sort]);

    const reset = () => { setQ(""); setType("الكل"); setStatus("الكل"); setMaxPrice(""); setMinArea(""); };
    const active = q || type !== "الكل" || status !== "الكل" || maxPrice || minArea;

    const inputCls =
        "w-full h-11 rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] px-4 text-sm text-[hsl(40_30%_95%)] placeholder:text-[hsl(40_10%_50%)] outline-none focus:border-[hsl(40_65%_55%/0.6)]";

    return (
        <BrowseShell
            eyebrow={company?.name}
            title="العقارات"
            subtitle="كل العقارات المعروضة مع بحث وفلترة حسب النوع، الحالة، السعر، الموقع والمساحة."
            stats={[
                { label: "إجمالى", value: data.properties.length },
                { label: "متاح", value: data.properties.filter((p) => p.status === "متاح").length },
                { label: "محجوز", value: data.properties.filter((p) => p.status === "محجوز").length },
            ]}
        >
            {/* Search + filter bar */}
            <div className="lux-card rounded-2xl p-5 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 flex-1 min-w-[240px] h-11 rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] px-4">
                        <Search className="w-4 h-4 text-[hsl(40_15%_65%)]" />
                        <input
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="ابحث بالاسم، الموقع، أو النوع..."
                            className="bg-transparent outline-none text-sm w-full text-[hsl(40_30%_95%)] placeholder:text-[hsl(40_10%_50%)]"
                        />
                    </div>
                    <select value={sort} onChange={(e) => setSort(e.target.value)} className={`${inputCls} max-w-[190px]`}>
                        {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                    </select>
                    <button
                        onClick={() => setShowFilters((v) => !v)}
                        className="flex items-center gap-2 h-11 px-4 rounded-xl border border-[hsl(40_30%_25%/0.4)] text-sm text-[hsl(40_20%_85%)] hover:border-[hsl(40_65%_55%/0.6)]"
                    >
                        <SlidersHorizontal className="w-4 h-4" /> الفلاتر
                    </button>
                </div>

                {showFilters && (
                    <div className="grid gap-3 md:grid-cols-4 pt-2 border-t border-[hsl(40_30%_25%/0.2)]">
                        <select value={type} onChange={(e) => setType(e.target.value)} className={inputCls}>
                            {types.map((t) => <option key={t} value={t}>{t === "الكل" ? "كل الأنواع" : t}</option>)}
                        </select>
                        <select value={status} onChange={(e) => setStatus(e.target.value)} className={inputCls}>
                            {["الكل", "متاح", "محجوز", "مباع"].map((s) => <option key={s} value={s}>{s === "الكل" ? "كل الحالات" : s}</option>)}
                        </select>
                        <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} type="number" placeholder="أقصى سعر (ر.س)" className={inputCls} />
                        <input value={minArea} onChange={(e) => setMinArea(e.target.value)} type="number" placeholder="أقل مساحة (م²)" className={inputCls} />
                    </div>
                )}

                <div className="flex items-center justify-between text-xs text-[hsl(40_15%_65%)]">
                    <span>{list.length} نتيجة</span>
                    {active && (
                        <button onClick={reset} className="flex items-center gap-1 text-[hsl(40_70%_60%)] hover:underline">
                            <X className="w-3.5 h-3.5" /> مسح الفلاتر
                        </button>
                    )}
                </div>
            </div>

            {list.length === 0 ? (
                <EmptyState title="لا توجد نتائج مطابقة" hint="جرّب توسيع نطاق السعر أو تغيير النوع." />
            ) : (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {list.map((p) => <PropertyCard key={p.id} p={p} />)}
                </div>
            )}
        </BrowseShell>
    );
};

export default BrowseProperties;