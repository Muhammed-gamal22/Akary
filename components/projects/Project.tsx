"use client";
import { formatPrice } from "@/data/siteData";
import { ProjectObj } from "@/types";
import { ArrowLeft, Building2, Calendar, MapPin } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const statusColor: Record<ProjectObj["project_status"], string> = {
    "قيد التنفيذ": "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    "مكتمل": "bg-green-500/10 text-green-400 border-green-500/30",
    "تخطيط": "bg-blue-500/10 text-blue-400 border-blue-500/30",
};

const Project = ({ proj, idx }: { proj: ProjectObj, idx: number }) => {
    const router = useRouter()

    return (
        <div
            // key={proj._id}
            // href={`projects/${proj._id}`}
            className={`group lux-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-0 hover:luxury-shadow transition-all duration-500 ${idx % 2 === 1 ? "lg:[direction:ltr]" : ""
                }`}
        >
            {/* <div className="relative h-80 lg:h-auto overflow-hidden">
                {proj.image && <img src={proj.image} alt={proj.project_name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />}
                <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220_30%_5%/0.6)] to-transparent" />
                <span className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold border ${statusColor[proj.project_status]}`}>{proj.project_status}</span>
            </div> */}
            <div className="p-8 lg:p-12 relative [direction:rtl] flex flex-col justify-center">
                <div className={`p-2 text-right inline-block w-fit border border-lux-gold rounded-full mb-2 ${statusColor[proj.project_status]}`}>{proj.project_status}</div>
                <p className="uppercase tracking-widest text-xl  gold-text font-bold mb-3">مدير المشروع: {proj.project_manager}</p>
                <h2 className={"text-3xl font-heading font-bold text-white mb-3 group-hover:text-[hsl(40_70%_60%)] transition-colors"}>{proj.project_name}</h2>
                <p className="text-sm text-[hsl(40_15%_85%)] flex items-center gap-2 mb-5">
                    <MapPin className="w-4 h-4 text-[hsl(40_70%_60%)]" />{proj.project_location}
                </p>
                <p className="text-[hsl(40_10%_65%)] leading-relaxed mb-6">{proj.project_type.label}</p>

                <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-[hsl(40_30%_25%/0.2)]">
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-[hsl(40_10%_55%)] mb-1">الوحدات</p>
                        <p className="text-lg font-heading font-bold text-white flex items-center gap-1.5">
                            <Building2 className="w-4 h-4 text-[hsl(40_70%_60%)]" />{proj.totalUnits}</p>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-[hsl(40_10%_55%)] mb-1">التسليم</p>
                        <p className="text-lg font-heading font-bold text-white flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-[hsl(40_70%_60%)]" />{new Date(proj.project_delivery_date).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-[hsl(40_10%_55%)] mb-1">يبدأ من</p>
                        <p className="text-lg font-heading font-bold gold-text">{formatPrice(proj.totalPrice)}</p>
                    </div>
                </div>

                {proj.project_status === "قيد التنفيذ" && (
                    <div className="mb-5">
                        <div className="flex items-center justify-between text-xs mb-2">
                            <span className="text-[hsl(40_10%_65%)]">نسبة الإنجاز</span>
                            <span className="text-[hsl(40_70%_60%)] font-semibold">{proj.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-[hsl(220_30%_5%)] rounded-full overflow-hidden">
                            <div className="h-full gold-gradient" style={{ width: `${proj.progress}%` }} />
                        </div>
                    </div>
                )}

                {/* <div className="flex items-center gap-2 text-[hsl(40_70%_60%)] text-sm font-medium">
                    استكشف المشروع
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-2 transition-transform" />
                </div> */}
            </div>
        </div>
    );
};

export default Project;