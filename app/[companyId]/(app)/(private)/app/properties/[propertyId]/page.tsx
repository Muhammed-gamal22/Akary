import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import axios from "axios";
import { Property } from "@/types";
import PropertyDescription from "@/components/propertyDetails/propertyDescription";
import BookingCard from "@/components/propertyDetails/bookingCard";
import { cookies } from "next/headers";
const features = ["مصعد خاص", "موقف سيارات", "أمن وحراسة 24/7", "مسبح", "نادى رياضى", "حديقة خاصة", "تشطيب فاخر", "نظام منزل ذكى"];

const BrowsePropertyDetail = async ({ params }: {
    params: Promise<{ companyId: string, propertyId: string }>;
}) => {
    const { companyId, propertyId } = await params;
    const cookieStore = await cookies();
    const apiToken = cookieStore.get("token")?.value;
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/properties/public/${propertyId}?company_id=${companyId}`)
    const { property } = res.data as { property: Property };

    return (

        <>
            <div className="grid  py-2 mx-auto w-[90%] gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <PropertyDescription property={property} />
                <BookingCard id={property._id} token={apiToken} />
            </div>
        </>
    );
};

export default BrowsePropertyDetail;