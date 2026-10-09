"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Bed, Bath, Maximize, Search } from "lucide-react";
import BrowseShell from "@/components/app/BrowseShell";
import { StatusBadge, EmptyState, fmtPrice, useActiveCompany } from "@/components/app/browseUi";
import { useParams } from "next/navigation";

const BrowseUnits = () => {
    const { company, data } = useActiveCompany();
    const [status, setStatus] = useState("متاح");
    const [project, setProject] = useState("الكل");
    const [q, setQ] = useState("");
    const { companyId } = useParams();
    const projectNames = useMemo(
        () => ["الكل", ...Array.from(new Set(data.units.map((u) => u.project)))],
        [data.units],
    );

    const list = useMemo(
        () =>
            data.units.filter((u) => {
                if (status !== "الكل" && u.status !== status) return false;
                if (project !== "الكل" && u.project !== project) return false;
                if (q.trim() && !`${u.name} ${u.type} ${u.project}`.includes(q.trim())) return false;
                return true;
            }),
        [data.units, status, project, q],
    );

    const inputCls =
        "h-11 rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] px-4 text-sm text-[hsl(40_30%_95%)] outline-none focus:border-[hsl(40_65%_55%/0.6)]";

    return (
        <>
            <div className="lux-card rounded-2xl p-5 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 flex-1 min-w-[220px] h-11 rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] px-4">
                    <Search className="w-4 h-4 text-[hsl(40_15%_65%)]" />
                    <input
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                        placeholder="ابحث برقم الوحدة أو النوع..."
                        className="bg-transparent outline-none text-sm w-full text-[hsl(40_30%_95%)] placeholder:text-[hsl(40_10%_50%)]"
                    />
                </div>
                <select value={project} onChange={(e) => setProject(e.target.value)} className={inputCls}>
                    {projectNames.map((p) => <option key={p} value={p}>{p === "الكل" ? "كل المشاريع" : p}</option>)}
                </select>
                <div className="flex gap-2">
                    {["الكل", "متاح", "محجوز", "مباع"].map((s) => (
                        <button
                            key={s}
                            onClick={() => setStatus(s)}
                            className={`px-4 h-11 rounded-xl text-sm transition-colors ${status === s
                                ? "gold-gradient text-[hsl(220_30%_10%)] font-semibold"
                                : "border border-[hsl(40_30%_25%/0.4)] text-[hsl(40_15%_78%)] hover:border-[hsl(40_65%_55%/0.6)]"
                                }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {list.length === 0 ? (
                <EmptyState title="لا توجد وحدات مطابقة" hint="جرّب اختيار مشروع آخر أو حالة مختلفة." />
            ) : (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {list.map((u) => (
                        <article key={u.id} className="lux-card rounded-2xl p-5 hover:luxury-shadow transition">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="font-heading font-bold text-[hsl(40_30%_95%)]">{u.name}</h3>
                                    <p className="text-xs text-[hsl(40_15%_65%)] mt-1">{u.project} · {u.type}</p>
                                </div>
                                <StatusBadge status={u.status} />
                            </div>
                            <div className="flex items-center gap-4 text-xs text-[hsl(40_15%_70%)] pb-4 border-b border-[hsl(40_30%_25%/0.2)]">
                                {u.beds > 0 && <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" />{u.beds} غرف</span>}
                                {u.baths > 0 && <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" />{u.baths} حمام</span>}
                                <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" />{u.area} م²</span>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                                <p className="text-lg font-heading font-bold gold-text">
                                    {fmtPrice(u.price)} <span className="text-xs text-[hsl(40_15%_65%)] font-normal">ر.س</span>
                                </p>
                                {u.status === "متاح" ? (
                                    <Link href={`/${companyId}/app/contact?unitId=${u.id}`} className="px-4 h-10 rounded-xl gold-gradient text-[hsl(220_30%_10%)] text-sm font-semibold flex items-center hover:opacity-90">
                                        احجز مبدئياً
                                    </Link>
                                ) : (
                                    <span className="text-xs text-[hsl(40_15%_55%)]">غير متاحة</span>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </>
    );
};

export default BrowseUnits;