import React from 'react'

const OurValues = ({ values }: { values: { i: any, t: string, d: string }[] }) => {
    return (
        <section className="py-20">
            <div className="container mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">قيمنا</p>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">ما يميّز تعاملنا</h2>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {values.map((v, i) => (
                        <div key={i} className="rounded-2xl p-6 hover:luxury-shadow transition-all">
                            <v.i className="w-8 h-8 text-[hsl(40_70%_60%)] mb-4" />
                            <h3 className="font-heading font-bold text-white mb-2">{v.t}</h3>
                            <p className="text-sm text-[hsl(40_10%_65%)] leading-relaxed">{v.d}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default OurValues