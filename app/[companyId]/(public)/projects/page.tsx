import Project from "@/components/projects/Project";
import EmptyBox from "@/customs/EmptyBox";
import { ProjectObj } from "@/types";
import axios from "axios";
import { Box } from "lucide-react";

const statusColor: Record<string, string> = {
    "قيد الإنشاء": "bg-[hsl(38_92%_50%/0.15)] text-[hsl(38_92%_60%)] border-[hsl(38_92%_50%/0.3)]",
    "مكتمل": "bg-[hsl(152_60%_42%/0.15)] text-[hsl(152_60%_55%)] border-[hsl(152_60%_42%/0.3)]",
    "للبيع": "bg-[hsl(40_70%_55%/0.15)] text-[hsl(40_70%_60%)] border-[hsl(40_70%_55%/0.3)]",
};

const ProjectsList = async ({ params }: { params: Promise<{ companyId: string }> }) => {
    const { companyId } = await params
    const projectsRes = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/projects/company/${companyId}`)
    const resData = projectsRes?.data || {}
    const projects = resData.projects || []
    return (
        <>
            <section className="pt-32 pb-12 bg-[hsl(220_30%_5%)] border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">المشاريع</p>
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-3"
                    >مشاريعنا الرائدة
                    </h1>
                    {/* <p className="text-[hsl(40_10%_65%)]">{projects.length} مشروع تطويري متميز</p> */}
                </div>
            </section>

            {projects.length > 0 ? <section className="py-16">
                <div className="container mx-auto space-y-8">
                    {projects.map((proj: ProjectObj, idx: number) => (
                        <Project proj={proj} idx={idx} />
                    ))}
                </div>
            </section> : <EmptyBox title="لا يوجد مشاريع" icon={<Box size={50} />} />}

        </>
    );
};

export default ProjectsList;