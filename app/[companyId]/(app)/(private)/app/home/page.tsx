"use client";
import Link from "next/link";
import { Search, Building2, FolderKanban, LayoutGrid, ArrowLeft, MapPin, CalendarDays } from "lucide-react";
import BrowseShell from "@/components/app/BrowseShell";
import { PropertyCard, SectionTitle, StatusBadge, fmtPrice, useActiveCompany } from
    "@/components/app/browseUi";
import { useParams } from "next/navigation";

const BrowseHome = () => {
    const { company, data } = useActiveCompany();
    const { companyId } = useParams()
    const available = data.properties.filter((p) => p.status === "متاح");
    const featured = (available.length ? available : data.properties).slice(0, 6);
    const projects = data.projects.slice(0, 3);
    const avg = data.properties.length
        ? Math.round(data.properties.reduce((s, p) => s + p.price, 0) / data.properties.length)
        : 0;

    return (
        <>

            <div>

                <div className="grid gap-4 md:grid-cols-3">
                    {[
                        { to: "/app/properties", icon: Building2, title: "العقارات", desc: "فلترة حسب النوع والسعر والموقع والمساحة", count: data.properties.length },
                        { to: "/app/projects", icon: FolderKanban, title: "المشاريع", desc: "نسب الإنجاز، موعد التسليم، والوحدات", count: data.projects.length },
                        { to: "/app/units", icon: LayoutGrid, title: "الوحدات المتاحة", desc: "اختر وحدة داخل مشروع واطلب حجز مبدئى", count: data.units.length },
                    ].map((c) => (
                        <Link key={c.to} href={`/${companyId}/${c.to}`} className="lux-card rounded-2xl p-6 group hover:luxury-shadow transition">
                            <div className="flex items-start justify-between mb-5">
                                <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center">
                                    <c.icon className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                                </div>
                                <ArrowLeft className="w-4 h-4 text-[hsl(40_10%_45%)] group-hover:text-[hsl(40_70%_60%)]" />
                            </div>
                            <p className="font-heading font-bold text-lg text-[hsl(40_30%_95%)]">{c.title} <span className="gold-text text-sm">({c.count})</span></p>
                            <p className="text-sm text-[hsl(40_15%_70%)] mt-1">{c.desc}</p>
                        </Link>
                    ))}
                </div>
                <section>
                    <SectionTitle title="عقارات مميزة" to="/app/properties" />
                    {featured.length === 0 ? (
                        <div className="lux-card rounded-2xl p-12 text-center text-sm text-[hsl(40_15%_65%)]">
                            لا توجد عقارات معروضة حالياً.
                        </div>
                    ) : (
                        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {featured.map((p) => <PropertyCard key={p.id} p={p} />)}
                        </div>
                    )}
                </section>
                {projects.length > 0 && (
                    <section>
                        <SectionTitle title="مشاريع بارزة" to="/app/projects" />
                        <div className="grid gap-5 md:grid-cols-3">
                            {projects.map((pr) => (
                                <Link key={pr.id} href={`/app/projects/${pr.id}`} className="lux-card rounded-2xl p-6 hover:luxury-shadow transition group">
                                    <div className="flex items-start justify-between mb-4">
                                        <h4 className="font-heading font-bold text-[hsl(40_30%_95%)] group-hover:text-[hsl(40_70%_60%)]">{pr.name}</h4>
                                        <StatusBadge status={pr.status} />
                                    </div>
                                    <p className="text-xs text-[hsl(40_15%_70%)] flex items-center gap-1 mb-2">
                                        <MapPin className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{pr.location}
                                    </p>
                                    <p className="text-xs text-[hsl(40_15%_70%)] flex items-center gap-1 mb-4">
                                        <CalendarDays className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />التسليم {pr.endDate}
                                    </p>
                                    <div className="h-2 rounded-full bg-[hsl(220_25%_14%)] overflow-hidden mb-2">
                                        <div className="h-full gold-gradient rounded-full" style={{ width: `${pr.progress}%` }} />
                                    </div>
                                    <div className="flex justify-between text-[11px] text-[hsl(40_15%_65%)]">
                                        <span>الإنجاز {pr.progress}%</span>
                                        <span>{pr.units - pr.sold} وحدة متاحة من {pr.units}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </>
    );
};

export default BrowseHome;