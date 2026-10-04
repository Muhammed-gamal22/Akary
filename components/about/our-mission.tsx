import React from 'react'
import { Compass, Target } from 'lucide-react'

const OurMission = () => {
    return (
        <section className="py-4 md:py-20  border-y border-[hsl(40_30%_25%/0.2)]">
            <div className="w-[90%] mx-auto grid md:grid-cols-2 gap-6">
                <div className=" rounded-2xl p-8">
                    <Target className="w-10 h-10 text-[hsl(40_70%_60%)] mb-4" />
                    <h3 className="text-2xl font-heading font-bold text-white mb-3">رسالتنا</h3>
                    <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                        نساعد كل عميل يلاقى العقار المناسب لاحتياجه وميزانيته، بتجربة واضحة وموثّقة من المعاينة حتى الإفراغ.
                    </p>
                </div>
                <div className=" rounded-2xl p-8">
                    <Compass className="w-10 h-10 text-[hsl(40_70%_60%)] mb-4" />
                    <h3 className="text-2xl font-heading font-bold text-white mb-3">رؤيتنا</h3>
                    <p className="text-[hsl(40_15%_85%)] leading-relaxed">
                        أن نكون الاسم الأول اللى يفكر فيه العميل عند البحث عن سكن أو استثمار عقارى.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default OurMission