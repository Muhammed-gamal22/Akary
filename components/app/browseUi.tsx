import Link from "next/link";
import { Heart, MapPin, Bed, Bath, Maximize, Scale, ArrowLeft } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useCompanies, type CompanyProperty } from "@/contexts/CompaniesContext";
import { useBrowse } from "@/contexts/BrowseContext";

export const fmtPrice = (n: number) =>
    n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)} مليون` : n.toLocaleString("ar-SA");

export const statusStyle: Record<string, string> = {
    "متاح": "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    "محجوز": "bg-amber-500/15 text-amber-400 border-amber-500/30",
    "مباع": "bg-red-500/15 text-red-400 border-red-500/30",
    "قيد التنفيذ": "bg-sky-500/15 text-sky-400 border-sky-500/30",
    "مكتمل": "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    "تخطيط": "bg-violet-500/15 text-violet-400 border-violet-500/30",
};

export const StatusBadge = ({ status }: { status: string }) => (
    <span className={`px-3 py-1 rounded-full text-xs border backdrop-blur-sm ${statusStyle[status] ?? "bg-white/10 text-white/80 border-white/20"}`}>
        {status}
    </span>
);

/** Data of the company the logged-in user is currently working in. */
export const useActiveCompany = () => {
    const { user } = useAuth();
    const { getCompany, getData } = useCompanies();
    const id = user?.activeCompanyId || "";
    return { companyId: id, company: getCompany(id), data: getData(id) };
};

export const SectionTitle = ({ title, to, cta }: { title: string; to?: string; cta?: string }) => (
    <div className="flex items-center justify-between mb-5">
        <h3 className="font-heading font-bold text-xl text-[hsl(40_30%_95%)]">{title}</h3>
        {to && (
            <Link href={to} className="text-xs text-[hsl(40_70%_60%)] hover:underline flex items-center gap-1">
                {cta || "عرض الكل"} <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
        )}
    </div>
);

export const EmptyState = ({ title, hint, action }: { title: string; hint?: string; action?: React.ReactNode }) => (
    <div className="lux-card rounded-2xl p-14 text-center">
        <h3 className="font-heading font-bold text-lg text-[hsl(40_30%_95%)] mb-2">{title}</h3>
        {hint && <p className="text-sm text-[hsl(40_15%_65%)] mb-5">{hint}</p>}
        {action}
    </div>
);

export const PropertyCard = ({ p }: { p: CompanyProperty }) => {
    const { isFavorite, toggleFavorite, inCompare, toggleCompare } = useBrowse();
    const fav = isFavorite(p.id);
    const cmp = inCompare(p.id);

    return (
        <article className="lux-card rounded-2xl overflow-hidden group hover:luxury-shadow transition-all">
            <Link href={`/app/properties/${p.id}`} className="block relative h-52 overflow-hidden">
                <img
                    src={p.image}
                    alt={`${p.title} - ${p.location}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[hsl(220_30%_5%/0.85)] to-transparent" />
                <div className="absolute top-4 right-4 flex gap-2">
                    <StatusBadge status={p.status} />
                    <span className="px-3 py-1 rounded-full text-xs bg-[hsl(220_30%_8%/0.7)] border border-[hsl(40_30%_25%/0.4)] text-[hsl(40_20%_85%)] backdrop-blur-sm">
                        {p.type}
                    </span>
                </div>
            </Link>
            <div className="p-5 space-y-3">
                <h4 className="font-heading font-bold text-[hsl(40_30%_95%)] line-clamp-1">
                    <Link href={`/app/properties/${p.id}`} className="hover:text-[hsl(40_70%_60%)] transition-colors">{p.title}</Link>
                </h4>
                <p className="text-xs text-[hsl(40_15%_70%)] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{p.location}
                </p>
                <div className="flex items-center gap-4 text-xs text-[hsl(40_15%_70%)] pb-3 border-b border-[hsl(40_30%_25%/0.2)]">
                    {p.beds > 0 && <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" />{p.beds} غرف</span>}
                    {p.baths > 0 && <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" />{p.baths} حمام</span>}
                    <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" />{p.area} م²</span>
                </div>
                <div className="flex items-center justify-between">
                    <p className="text-lg font-heading font-bold gold-text">
                        {fmtPrice(p.price)} <span className="text-xs text-[hsl(40_15%_65%)] font-normal">ر.س</span>
                    </p>
                    <div className="flex gap-1.5">
                        <button
                            onClick={() => toggleCompare(p.id)}
                            title="أضف للمقارنة"
                            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${cmp
                                ? "gold-gradient border-transparent text-[hsl(220_30%_10%)]"
                                : "border-[hsl(40_30%_25%/0.4)] text-[hsl(40_15%_70%)] hover:border-[hsl(40_65%_55%/0.6)]"
                                }`}
                        >
                            <Scale className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => toggleFavorite(p.id)}
                            title="أضف للمفضلة"
                            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${fav
                                ? "bg-red-500/15 border-red-500/40 text-red-400"
                                : "border-[hsl(40_30%_25%/0.4)] text-[hsl(40_15%_70%)] hover:border-[hsl(40_65%_55%/0.6)]"
                                }`}
                        >
                            <Heart className={`w-4 h-4 ${fav ? "fill-current" : ""}`} />
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
};