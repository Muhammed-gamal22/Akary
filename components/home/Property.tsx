import { formatPrice } from '@/data/siteData'
import { Property } from '@/types'
import { Bath, Bed, MapPin, Maximize } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const PropertyData = ({ property, auth }: { property: Property, auth?: boolean }) => {
    const link = auth ? `/${property.company_id}/app/properties/${property._id}` : `/${property.company_id}/properties/${property._id}`;
    const propertyStatusCLassName = property.property_status === "متاح" ? "gold-gradient text-[hsl(220_30%_10%)]" : "bg-green-500 text-white"
    return (
        <Link key={property._id} href={link} className="group  rounded-2xl overflow-hidden hover:luxury-shadow transition-all duration-500">
            <div className="relative h-56 overflow-hidden">
                <Image
                    src={property.property_photos[0].url}
                    alt={property.property_name}
                    fill
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className={`absolute top-4 right-4 px-3 py-1 rounded-full 
                text-[11px] font-semibold ${propertyStatusCLassName}`}>
                    {property.property_status}
                </span>
            </div>
            <div className="p-6 space-y-3">
                <h3 className="font-heading font-bold text-lg text-white group-hover:text-[hsl(40_70%_60%)] transition-colors">{property.property_name}</h3>
                <p className="text-xs text-[hsl(40_10%_65%)] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{property.property_location}
                </p>
                <div className="flex items-center gap-4 text-xs text-[hsl(40_15%_80%)] pt-2 border-t border-[hsl(40_30%_25%/0.2)]">
                    <span className="flex items-center gap-1">
                        <Bed className="w-3.5 h-3.5" />{property.property_beds}</span>
                    <span className="flex items-center gap-1">
                        <Bath className="w-3.5 h-3.5" />{property.property_baths}</span>
                    <span className="flex items-center gap-1">
                        <Maximize className="w-3.5 h-3.5" />{property.property_space} م²</span>
                </div>
                <p className="text-xl font-heading font-bold gold-text">{formatPrice(property.property_price)} <span className="text-xs">ر.س</span></p>
            </div>
        </Link>
    )
}

export default PropertyData;