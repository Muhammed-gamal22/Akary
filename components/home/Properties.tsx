import { ArrowLeft, Bath, Bed, MapPin, Maximize } from 'lucide-react'
import Link from 'next/link'
import axios from 'axios';
import Image from 'next/image';
import { formatPrice } from '@/data/siteData';
import { Property } from '@/types';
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
                    <Link href={`/${companyId}/properties`} className="flex items-center gap-2 text-sm text-[hsl(40_70%_60%)] hover:underline">
                        كل العقارات <ArrowLeft className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {propertiesData.map((p: Property) => (
                        <Link key={p._id} href={`/${companyId}/properties/${p._id}`} className="group  rounded-2xl overflow-hidden hover:luxury-shadow transition-all duration-500">
                            <div className="relative h-56 overflow-hidden">
                                <Image
                                    src={p.property_photos[0].url}
                                    alt={p.property_name}
                                    fill
                                    loading="lazy"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-[11px] font-semibold gold-gradient text-[hsl(220_30%_10%)]">
                                    {p.property_status}
                                </span>
                            </div>
                            <div className="p-6 space-y-3">
                                <h3 className="font-heading font-bold text-lg text-white group-hover:text-[hsl(40_70%_60%)] transition-colors">{p.property_name}</h3>
                                <p className="text-xs text-[hsl(40_10%_65%)] flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{p.property_location}
                                </p>
                                <div className="flex items-center gap-4 text-xs text-[hsl(40_15%_80%)] pt-2 border-t border-[hsl(40_30%_25%/0.2)]">
                                    <span className="flex items-center gap-1">
                                        <Bed className="w-3.5 h-3.5" />{p.property_beds}</span>
                                    <span className="flex items-center gap-1">
                                        <Bath className="w-3.5 h-3.5" />{p.property_baths}</span>
                                    <span className="flex items-center gap-1">
                                        <Maximize className="w-3.5 h-3.5" />{p.property_space} م²</span>
                                </div>
                                <p className="text-xl font-heading font-bold gold-text">{formatPrice(p.property_price)} <span className="text-xs">ر.س</span></p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Properties