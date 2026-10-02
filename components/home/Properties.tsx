import { ArrowLeft, Bath, Bed, MapPin, Maximize, SquareDashedMousePointer } from 'lucide-react'
import Link from 'next/link'
import axios from 'axios';
import Image from 'next/image';
import { formatPrice } from '@/data/siteData';
import { Property } from '@/types';
import PropertyData from './Property';
import EmptyBox from '@/customs/EmptyBox';
import { Box } from "lucide-react"
const Properties = async ({ companyId }: { companyId: string }) => {
    console.log(companyId)
    const propertiesRes = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/properties/company/${companyId}`)
    const propertiesData = propertiesRes.data.properties.slice(0, 3)
    return (
        <section className="py-20">
            <div className="container mx-auto">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                    <div>
                        <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">عقارات مميزة</p>
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">أحدث ما وصلنا</h2>
                    </div>
                    {propertiesData.length !== 0 && <Link href={`/${companyId}/properties`} className="flex items-center gap-2 text-sm text-[hsl(40_70%_60%)] hover:underline">
                        كل العقارات <ArrowLeft className="w-4 h-4" />
                    </Link>}
                </div>

                {propertiesData.length === 0 ? (
                    <EmptyBox title="لا توجد عقارات" icon={
                        <Box className="w-12 h-12 text-muted-foreground/50" />} />
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {propertiesData.map((p: Property) => (
                            <PropertyData key={p._id} property={p} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}

export default Properties