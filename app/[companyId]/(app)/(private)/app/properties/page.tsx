"use client";
import BrowseShell from "@/components/app/BrowseShell";
import PropertyData from "@/components/home/Property";
import { Button } from "@/components/ui/button";
import EmptyBox from "@/customs/EmptyBox";
import { getData } from "@/services/services";
import { Property } from "@/types";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Box } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import Cookies from 'js-cookie'
const SORTS = [
    { id: "newest", label: "الأحدث" },
    { id: "priceAsc", label: "السعر: الأقل أولاً" },
    { id: "priceDesc", label: "السعر: الأعلى أولاً" },
    { id: "areaDesc", label: "المساحة: الأكبر أولاً" },
];

const BrowseProperties = () => {
    const { companyId } = useParams();
    const [pageIndex, setPageIndex] = useState(0)
    const token = Cookies.get("token");
    const { data: resData, isLoading, error } = useQuery({
        queryKey: ["properties", companyId, pageIndex],
        queryFn: async () => getData(`/properties/company-properties/${companyId}`, {
            page: pageIndex + 1,
            limit: 6,
        })
    })
    const totalPages = resData?.pages || 0;
    const properties = resData?.properties || [];
    const inputCls =
        "w-full h-11 rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] px-4 text-sm text-[hsl(40_30%_95%)] placeholder:text-[hsl(40_10%_50%)] outline-none focus:border-[hsl(40_65%_55%/0.6)]";

    return (

        <div className="container mx-auto">
            {properties.length === 0 ? (
                <EmptyBox title="لا توجد عقارات" icon={<Box className="w-12 h-12 text-muted-foreground/50" />} />
            ) : (
                <div className="w-[90%] mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {properties.map((p: Property) => (
                            <PropertyData auth={true} key={p._id} property={p} />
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

    );
};

export default BrowseProperties;