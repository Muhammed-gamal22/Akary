"use client";
import PropertyData from "@/components/home/Property";
import { Button } from "@/components/ui/button";
import { getData } from "@/services/services";
import { Property } from "@/types";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { SlidersHorizontal } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
const cities = ["جميع المدن", "الرياض", "جدة", "الدمام"];
const types = ["جميع الأنواع", "فيلا", "شقة", "بنتهاوس", "مكتب"];
const purposes = ["الكل", "للبيع", "للإيجار"];

const PropertiesList = () => {
    const { companyId } = useParams();
    // const [params] = useSearchParams();
    // const [search, setSearch] = useState("");
    // const [city, setCity] = useState("جميع المدن");
    // const [type, setType] = useState("جميع الأنواع");
    // const [purpose, setPurpose] = useState("الكل");
    // const [sort, setSort] = useState("newest");
    const [pageIndex, setPageIndex] = useState(0)
    const { data: resData, isLoading, error } = useQuery({
        queryKey: ["properties", companyId, pageIndex],
        queryFn: async () => getData(`/properties/company-properties/${companyId}`, {
            page: pageIndex + 1,
            limit: 6,
        })
    })
    const totalPages = resData?.pages || 0;
    const properties = resData?.properties || [];
    console.log(resData);

    // const filtered = useMemo(() => {`
    //     let res = properties.filter((p) => {
    //         if (search && !p.title.includes(search) && !p.location.includes(search)) return false;
    //         if (city !== "جميع المدن" && p.city !== city) return false;
    //         if (type !== "جميع الأنواع" && p.type !== type) return false;
    //         if (purpose !== "الكل" && p.purpose !== purpose) return false;
    //         return true;
    //     });
    //     if (sort === "price-asc") res = [...res].sort((a, b) => a.price - b.price);
    //     if (sort === "price-desc") res = [...res].sort((a, b) => b.price - a.price);
    //     if (sort === "area-desc") res = [...res].sort((a, b) => b.area - a.area);
    //     return res;
    // }, [search, city, type, purpose, sort]);

    return (
        <>
            {/* Page Header */}
            <section className="pt-32 pb-12 bg-[hsl(220_30%_5%)] border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">العقارات</p>
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-3">استعرض جميع العقارات</h1>
                    <p className="text-[hsl(40_10%_65%)]">{ } عقار متاح حالياً</p>
                </div>
            </section>

            {/* Filters */}
            {/* <section className="py-8 sticky top-20 bg-[hsl(220_30%_7%/0.95)] backdrop-blur-xl z-30 border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto">
                    <div className="lux-card rounded-2xl p-4 grid grid-cols-1 md:grid-cols-6 gap-3 items-center">
                        <div className="md:col-span-2 flex items-center gap-2 bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-4 py-3">
                            <Search className="w-4 h-4 text-[hsl(40_70%_60%)]" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="ابحث عن عقار..."
                                className="bg-transparent text-sm text-white outline-none w-full placeholder:text-[hsl(40_10%_55%)]"
                            />
                        </div>
                        <select value={city} onChange={(e) => setCity(e.target.value)} className="bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-3 py-3 text-sm text-white outline-none">
                            {cities.map((c) => <option key={c} className="bg-[hsl(220_30%_10%)]">{c}</option>)}
                        </select>
                        <select value={type} onChange={(e) => setType(e.target.value)} className="bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-3 py-3 text-sm text-white outline-none">
                            {types.map((t) => <option key={t} className="bg-[hsl(220_30%_10%)]">{t}</option>)}
                        </select>
                        <select value={purpose} onChange={(e) => setPurpose(e.target.value)} className="bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-3 py-3 text-sm text-white outline-none">
                            {purposes.map((p) => <option key={p} className="bg-[hsl(220_30%_10%)]">{p}</option>)}
                        </select>
                        <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-3 py-3 text-sm text-white outline-none">
                            <option value="newest" className="bg-[hsl(220_30%_10%)]">الأحدث</option>
                            <option value="price-asc" className="bg-[hsl(220_30%_10%)]">السعر: الأقل</option>
                            <option value="price-desc" className="bg-[hsl(220_30%_10%)]">السعر: الأعلى</option>
                            <option value="area-desc" className="bg-[hsl(220_30%_10%)]">المساحة: الأكبر</option>
                        </select>
                    </div>
                </div>
            </section> */}
            <section className="py-12">
                <div className="container mx-auto">
                    {properties.length === 0 ? (
                        <div className="text-center py-20">
                            <SlidersHorizontal className="w-12 h-12 mx-auto text-[hsl(40_30%_30%)] mb-4" />
                            <p className="text-[hsl(40_10%_65%)]">لا توجد نتائج مطابقة لبحثك</p>
                        </div>
                    ) : (
                        <div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {properties.map((p: Property) => (
                                    <PropertyData property={p} />
                                ))}
                            </div>
                            <div className="flex  p-2 gap-3 items-center">
                                <Button
                                    className="!bg-muted cursor-pointer !text-lux-gold disabled:!cursor-not-allowed"
                                    disabled={pageIndex === 0}
                                    onClick={() =>
                                        setPageIndex(pageIndex - 1)
                                    } >
                                    السابق
                                </Button>
                                <span className="text-white! inline-block">
                                    الصفحة {pageIndex + 1} من {totalPages}
                                </span>
                                <Button
                                    className="text-lux-gold cursor-pointer disabled:!cursor-not-allowed"
                                    disabled={pageIndex + 1 >= totalPages}
                                    onClick={() =>
                                        setPageIndex(pageIndex + 1)
                                    }
                                >
                                    التالي
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
};

export default PropertiesList;