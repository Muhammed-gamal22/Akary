import Link from "next/link";
import { ArrowLeft, Bath, Bed, Building2, Heart, MapPin, Maximize, Scale, Share2 } from "lucide-react";
import axios from "axios";

import { Property } from "@/types";
import PropertyDescription from "@/components/propertyDetails/propertyDescription";
import BookingCard from "@/components/propertyDetails/bookingCard";
const features = ["مصعد خاص", "موقف سيارات", "أمن وحراسة 24/7", "مسبح", "نادى رياضى", "حديقة خاصة", "تشطيب فاخر", "نظام منزل ذكى"];

const BrowsePropertyDetail = async ({ params }: {
    params: Promise<{ companyId: string, propertyId: string }>;
}) => {
    const { companyId, propertyId } = await params;
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/properties/public/${propertyId}?company_id=${companyId}`)
    const { property } = res.data as { property: Property };

    return (
        // <BrowseShell
        //     eyebrow={`${company?.name} · ${p.type}`}
        //     title={p.title}
        //     subtitle={`${p.location} — ${p.area} م² · ${p.beds} غرف · ${p.baths} حمام`}
        //     stats={[
        //         { label: "ر.س", value: fmtPrice(p.price) },
        //         { label: "م²", value: p.area },
        //         { label: "سعر المتر", value: Math.round(p.price / Math.max(p.area, 1)).toLocaleString("ar-SA") },
        //     ]}
        // >
        <>
            <Link href="/app/properties" className="inline-flex items-center gap-1 text-xs text-[hsl(40_70%_60%)] hover:underline">
                <ArrowLeft className="w-3.5 h-3.5" /> رجوع لكل العقارات
            </Link>

            <div className="grid py-2 mx-auto container gap-6 lg:grid-cols-3">
                <PropertyDescription property={property} />
                <BookingCard />
                {/*  */}
            </div>

            {/* /* {similar.length > 0 && (
           <section>
               <h3 className="font-heading font-bold text-xl mb-5 text-[hsl(40_30%_95%)]">عقارات مشابهة</h3>
               <div className="grid gap-5 md:grid-cols-3">
                   {similar.map((s) => <PropertyCard key={s.id} p={s} />)}
               </div>
           </section>
        )} */}
        </>
        // </BrowseShell>
    );
};

export default BrowsePropertyDetail;