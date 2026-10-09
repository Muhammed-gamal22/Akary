"use client"
import { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, CalendarDays, User, ArrowLeft } from "lucide-react";
import BrowseShell from "@/components/app/BrowseShell";
import { StatusBadge, EmptyState, fmtPrice, useActiveCompany } from "@/components/app/browseUi";

const BrowseProjects = () => {
    const { company, data } = useActiveCompany();
    const [status, setStatus] = useState("الكل");

    const list = useMemo(
        () => data.projects.filter((p) => status === "الكل" || p.status === status),
        [data.projects, status],
    );

    return (
        <>
            <div className="flex flex-wrap gap-2">
                {["الكل", "تخطيط", "قيد التنفيذ", "مكتمل"].map((s) => (
                    <button
                        key={s}
                        onClick={() => setStatus(s)}
                        className={`px-5 h-10 rounded-full text-sm transition-colors ${status === s
                            ? "gold-gradient text-[hsl(220_30%_10%)] font-semibold"
                            : "border border-[hsl(40_30%_25%/0.4)] text-[hsl(40_15%_78%)] hover:border-[hsl(40_65%_55%/0.6)]"
                            }`}
                    >
                        {s}
                    </button>
                ))}
            </div>
            {list.length === 0 ? (
                <EmptyState title="لا توجد مشاريع" hint="لم يتم إضافة مشاريع بهذه الحالة بعد." />
            ) : (
                <div className="grid w-[90%] mx-auto gap-5 md:grid-cols-2">
                    {list.map((pr) => {
                        const available = Math.max(pr.units - pr.sold, 0);
                        return (
                            <article key={pr.id} className="lux-card rounded-2xl p-6 group hover:luxury-shadow transition">
                                <div className="flex items-start justify-between gap-4 mb-4">
                                    <div>
                                        <h3 className="font-heading font-bold text-lg text-[hsl(40_30%_95%)] group-hover:text-[hsl(40_70%_60%)]">
                                            <Link href={`/app/projects/${pr.id}`}>{pr.name}</Link>
                                        </h3>
                                        <p className="text-xs text-[hsl(40_15%_70%)] flex items-center gap-1 mt-2">
                                            <MapPin className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{pr.location}
                                        </p>
                                    </div>
                                    <StatusBadge status={pr.status} />
                                </div>

                                <div className="h-2 rounded-full bg-[hsl(220_25%_14%)] overflow-hidden mb-2">
                                    <div className="h-full gold-gradient rounded-full transition-all" style={{ width: `${pr.progress}%` }} />
                                </div>
                                <p className="text-[11px] text-[hsl(40_15%_65%)] mb-5">نسبة الإنجاز {pr.progress}%</p>

                                <div className="grid grid-cols-3 gap-3 mb-5">
                                    {[
                                        { label: "إجمالى الوحدات", value: pr.units },
                                        { label: "متاحة", value: available },
                                        { label: "مبيعة", value: pr.sold },
                                    ].map((s) => (
                                        <div key={s.label} className="rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.25)] p-3 text-center">
                                            <p className="font-heading font-bold gold-text">{s.value}</p>
                                            <p className="text-[10px] text-[hsl(40_15%_65%)] mt-1">{s.label}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between text-xs text-[hsl(40_15%_70%)] pt-4 border-t border-[hsl(40_30%_25%/0.2)]">
                                    <span className="flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />التسليم {pr.endDate}</span>
                                    <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{pr.manager}</span>
                                </div>

                                <div className="flex items-center justify-between mt-4">
                                    <p className="text-sm gold-text font-heading font-bold">{fmtPrice(pr.budget)} ر.س</p>
                                    <Link href={`/app/projects/${pr.id}`} className="text-xs text-[hsl(40_70%_60%)] hover:underline flex items-center gap-1">
                                        تفاصيل المشروع <ArrowLeft className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </>
    );
};

export default BrowseProjects;