
"use client";
import { ArrowLeft, Bath, Bed, Building2, Heart, MapPin, Maximize, Scale, Share2 } from "lucide-react";
import { Property } from "@/types";
import { StatusBadge } from "@/components/app/browseUi";
import Gallery from "./Gallery";
const PropertyDescription = ({ property }: { property: Property }) => {
    return (
        <div className="lg:col-span-2   mt-20 space-y-6">
            <div className="lux-card rounded-2xl overflow-hidden">
                <div className="relative h-[380px]">
                    <Gallery photos={property?.property_photos} />
                    {/* <img src={property?.property_photos?.[0].url} alt={`${property?.property_name} - ${property?.property_name}`} className="w-full h-full object-cover" /> */}
                    {/* <div className="absolute top-5 right-5 flex gap-2"><StatusBadge status={property?.property_status} /></div> */}
                    {/* <div className="absolute top-5 left-5 flex gap-2">
                        <button
                            // onClick={() => toggleFavorite(p.id)}
                            // className={`w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center ${fav ? "bg-red-500/25 border-red-500/50 text-red-300" : "bg-[hsl(220_30%_8%/0.6)] border-[hsl(40_30%_25%/0.4)] text-[hsl(40_20%_85%)]"}`}
                            aria-label="مفضلة"
                        >
                            <Heart className={`w-4 h-4`} />
                        </button>
                        <button
                            // onClick={() => toggleCompare(p.id)}
                            // className={`w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center ${cmp ? "gold-gradient border-transparent text-[hsl(220_30%_10%)]" : "bg-[hsl(220_30%_8%/0.6)] border-[hsl(40_30%_25%/0.4)] text-[hsl(40_20%_85%)]"}`}
                            aria-label="مقارنة"
                        >
                            <Scale className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => {
                                // navigator.clipboard?.writeText(window.location.href);
                            }}
                            className="w-10 h-10 rounded-full bg-[hsl(220_30%_8%/0.6)] backdrop-blur-md border border-[hsl(40_30%_25%/0.4)] text-[hsl(40_20%_85%)] flex items-center justify-center"
                            aria-label="مشاركة"
                        >
                            <Share2 className="w-4 h-4" />
                        </button>
                    </div> */}
                </div>
                {/* <div className="grid grid-cols-4 gap-2 p-2">
                    {[0, 1, 2, 3].map((i) => (
                        <div key={i} className="h-20 rounded-lg overflow-hidden opacity-70 hover:opacity-100 transition">
                            <img src={property?.property_photos?.[i]?.url} alt={`${property?.property_name} - ${property?.property_name}`} loading="lazy" className="w-full h-full object-cover" />
                        </div>
                    ))}
                </div> */}
            </div>
            <div className="lux-card rounded-2xl p-6">
                <h3 className="font-heading font-bold text-lg mb-5 text-[hsl(40_30%_95%)]">المواصفات</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { icon: Maximize, label: "المساحة", value: `${property?.property_space} م²` },
                        { icon: Bed, label: "غرف النوم", value: property?.property_beds || "—" },
                        { icon: Bath, label: "الحمامات", value: property?.property_baths || "—" },
                        { icon: Building2, label: "النوع", value: property?.property_type },
                    ].map((s) => (
                        <div key={s.label} className="rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.25)] p-4">
                            <s.icon className="w-4 h-4 text-[hsl(40_70%_60%)] mb-2" />
                            <p className="text-sm font-semibold text-[hsl(40_30%_95%)]">{s.value}</p>
                            <p className="text-[11px] text-[hsl(40_15%_65%)] mt-0.5">{s.label}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="lux-card rounded-2xl p-6">
                <h3 className="font-heading font-bold text-lg mb-3 text-[hsl(40_30%_95%)]">الوصف</h3>
                <p className="text-sm text-[hsl(40_15%_75%)] leading-relaxed mb-6">
                    {property?.property_description}
                </p>
                {/* <h4 className="font-heading font-semibold mb-3 text-[hsl(40_30%_95%)]">المميزات</h4> */}
                {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {property?.property_features?.map((f) => (
                                <span key={f} className="flex items-center gap-2 text-xs text-[hsl(40_15%_75%)]">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{f}
                                </span>
                            ))}
                        </div> */}
            </div>
            <div className="lux-card rounded-2xl p-6">
                <h3 className="font-heading font-bold text-lg mb-4 text-[hsl(40_30%_95%)]">الموقع</h3>
                <div className="h-56 rounded-xl border border-[hsl(40_30%_25%/0.3)] flex flex-col items-center justify-center bg-[hsl(220_25%_9%)]">
                    <MapPin className="w-8 h-8 text-[hsl(40_70%_60%)] mb-2" />
                    <p className="text-sm text-[hsl(40_20%_85%)]">{property?.property_location}</p>
                    {/* <p className="text-xs text-[hsl(40_15%_60%)] mt-1">خريطة تفاعلية</p> */}
                </div>
            </div>
        </div>
    )
}

export default PropertyDescription