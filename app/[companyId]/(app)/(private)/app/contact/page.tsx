"use client";
import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Clock, CheckCircle2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import BrowseShell from "@/components/app/BrowseShell";
import { useActiveCompany } from "@/components/app/browseUi";
import { useBrowse } from "@/contexts/BrowseContext";
import { useCompanies } from "@/contexts/CompaniesContext";

const BrowseContact = () => {
    const { companyId, company, data } = useActiveCompany();
    const { addRequest, requests } = useBrowse();
    const { addItem } = useCompanies();
    const [form, setForm] = useState({ name: "", phone: "", email: "", target: "", date: "", time: "", message: "" });

    const inputCls =
        "w-full h-11 rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] px-4 text-sm text-[hsl(40_30%_95%)] placeholder:text-[hsl(40_10%_50%)] outline-none focus:border-[hsl(40_65%_55%/0.6)]";

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name || !form.phone) {
            toast({ title: "بيانات ناقصة", description: "الاسم ورقم الجوال مطلوبان.", variant: "destructive" });
            return;
        }
        const title = form.target || "استفسار عام";
        addRequest({
            kind: "عام", targetId: "", targetTitle: title,
            name: form.name, phone: form.phone, email: form.email,
            date: form.date, time: form.time, message: form.message,
        });
        addItem(companyId, "leads", {
            id: Math.random().toString(36).slice(2, 10),
            name: form.name, phone: form.phone, email: form.email,
            property: title, source: "طلب معاينة", stage: "جديد",
            date: new Date().toISOString().slice(0, 10),
            notes: `${form.date} ${form.time} — ${form.message}`,
        });
        setForm({ name: "", phone: "", email: "", target: "", date: "", time: "", message: "" });
        toast({ title: "تم إرسال طلبك", description: "سنتواصل معك لتأكيد الموعد." });
    };

    return (
        <>
            <div className="grid gap-6 lg:grid-cols-3">
                <form onSubmit={submit} className="lux-card rounded-2xl p-6 lg:col-span-2 space-y-4">
                    <h3 className="font-heading font-bold text-lg text-[hsl(40_30%_95%)]">بيانات الطلب</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="الاسم الكامل" className={inputCls} />
                        <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="رقم الجوال" className={inputCls} />
                        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="البريد الإلكترونى" className={inputCls} />
                        <select value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} className={inputCls}>
                            <option value="">العقار / المشروع المهتم به</option>
                            {data.properties.map((p) => <option key={p.id} value={p.title}>{p.title}</option>)}
                            {data.projects.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
                        </select>
                        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={inputCls} />
                        <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className={inputCls} />
                    </div>
                    <textarea
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        rows={4}
                        placeholder="اكتب استفسارك أو تفضيلاتك..."
                        className="w-full rounded-xl bg-[hsl(220_25%_10%)] border border-[hsl(40_30%_25%/0.3)] p-4 text-sm text-[hsl(40_30%_95%)] placeholder:text-[hsl(40_10%_50%)] outline-none focus:border-[hsl(40_65%_55%/0.6)]"
                    />
                    <button type="submit" className="h-12 px-8 rounded-xl gold-gradient text-[hsl(220_30%_10%)] font-semibold hover:opacity-90">
                        إرسال الطلب
                    </button>
                </form>

                <aside className="space-y-5">
                    <div className="lux-card rounded-2xl p-6 space-y-4">
                        <h3 className="font-heading font-bold text-lg text-[hsl(40_30%_95%)]">بيانات التواصل</h3>
                        {[
                            { icon: Phone, label: "الهاتف", value: company?.phone, ltr: true },
                            { icon: Mail, label: "البريد", value: company?.email, ltr: true },
                            { icon: MapPin, label: "العنوان", value: company?.address },
                            { icon: Clock, label: "ساعات العمل", value: "الأحد - الخميس · ٩ص - ٦م" },
                        ].map((c) => (
                            <div key={c.label} className="flex items-start gap-3">
                                <div className="w-9 h-9 rounded-lg gold-gradient flex items-center justify-center shrink-0">
                                    <c.icon className="w-4 h-4 text-[hsl(220_30%_10%)]" />
                                </div>
                                <div>
                                    <p className="text-[11px] text-[hsl(40_15%_60%)]">{c.label}</p>
                                    <p className="text-sm text-[hsl(40_25%_90%)]" dir={c.ltr ? "ltr" : undefined}>{c.value || "—"}</p>
                                </div>
                            </div>
                        ))}
                        <a
                            href={`https://wa.me/?text=${encodeURIComponent("مرحباً، أرغب فى استفسار عقارى")}`}
                            target="_blank" rel="noreferrer"
                            className="w-full h-11 rounded-xl border border-emerald-500/30 text-emerald-400 flex items-center justify-center gap-2 text-sm hover:bg-emerald-500/10"
                        >
                            <MessageCircle className="w-4 h-4" /> محادثة واتساب
                        </a>
                    </div>

                    <div className="lux-card rounded-2xl p-6">
                        <h3 className="font-heading font-bold text-lg text-[hsl(40_30%_95%)] mb-4">كيف تسير الرحلة؟</h3>
                        <ol className="space-y-3">
                            {["إرسال الطلب", "تأكيد الموعد هاتفياً", "المعاينة الميدانية", "العرض والتعاقد"].map((s, i) => (
                                <li key={s} className="flex items-center gap-3 text-sm text-[hsl(40_15%_78%)]">
                                    <span className="w-6 h-6 rounded-full gold-gradient text-[hsl(220_30%_10%)] text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                                    {s}
                                </li>
                            ))}
                        </ol>
                    </div>
                </aside>
            </div>
            {requests.length > 0 && (
                <section>
                    <h3 className="font-heading font-bold text-xl text-[hsl(40_30%_95%)] mb-5">آخر طلباتك</h3>
                    <div className="space-y-3">
                        {requests.slice(0, 5).map((r) => (
                            <div key={r.id} className="lux-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <CheckCircle2 className="w-4 h-4 text-[hsl(40_70%_60%)]" />
                                    <div>
                                        <p className="text-sm font-semibold text-[hsl(40_30%_95%)]">{r.targetTitle}</p>
                                        <p className="text-xs text-[hsl(40_15%_65%)] mt-1">{r.date || "بدون موعد"} {r.time} · أُرسل {r.createdAt}</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 rounded-full text-xs bg-amber-500/15 text-amber-400 border border-amber-500/30">{r.status}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </>
    );
};

export default BrowseContact;