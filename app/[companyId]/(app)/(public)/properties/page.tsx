"use client";
import PropertyData from "@/components/home/Property";
import { Button } from "@/components/ui/button";
import EmptyBox from "@/customs/EmptyBox";
import { getData } from "@/services/services";
import { Property } from "@/types";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Box, SlidersHorizontal } from "lucide-react";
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
    return (
        <>
            <section className="pt-32 pb-12 bg-[hsl(220_30%_5%)] border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="w-[90%] mx-auto">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">العقارات</p>
                    <h1 className=" text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-3">استعرض جميع العقارات</h1>
                    {/* <p className="text-[hsl(40_10%_65%)]">{ } عقار متاح حالياً</p> */}
                </div>
            </section>
            <section className="py-12">
                <div className="container mx-auto">
                    {properties.length === 0 ? (
                        <EmptyBox title="لا توجد عقارات"
                            icon={<Box
                                className="w-12 h-12 text-muted-foreground/50"
                            />} />
                    ) : (
                        <div className="w-[90%] mx-auto">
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
            </section >
        </>
    );
};

export default PropertiesList;