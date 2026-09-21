"use client"
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

const leadSchema = z.object({
  name: z.string().trim().min(2, "الاسم قصير جداً").max(100, "الاسم طويل جداً"),
  phone: z.string().trim().regex(/^[0-9+\-\s()]{8,20}$/, "رقم جوال غير صالح"),
  email: z.string().trim().email("بريد غير صالح").max(255).optional().or(z.literal("")),
  message: z.string().trim().max(1000, "الرسالة طويلة جداً").optional(),
});

type Props = { propertyTitle?: string; compact?: boolean };

const LeadForm = ({ propertyTitle, compact = false }: Props) => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = leadSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("تم استلام طلبك بنجاح! سنتواصل معك قريباً");
      setForm({ name: "", phone: "", email: "", message: "" });
    }, 800);
  };

  const inputCls =
    "w-full bg-lux-bg-darker border border-lux-border/30 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-lux-gold placeholder:text-lux-muted-subtle transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {!compact && propertyTitle && (
        <div className="text-xs text-lux-gold bg-lux-gold/8 border gold-border rounded-lg p-3">
          استفسار عن: {propertyTitle}
        </div>
      )}
      <input
        type="text"
        placeholder="الاسم الكامل"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className={inputCls}
        maxLength={100}
        required
      />
      <input
        type="tel"
        placeholder="رقم الجوال"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        className={inputCls}
        maxLength={20}
        required
        dir="ltr"
      />
      <input
        type="email"
        placeholder="البريد الإلكتروني (اختياري)"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className={inputCls}
        maxLength={255}
      />
      <textarea
        placeholder="رسالتك (اختياري)"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className={`${inputCls} resize-none`}
        rows={compact ? 2 : 4}
        maxLength={1000}
      />
      <Button type="submit" disabled={loading} className="w-full gold-gradient text-lux-text-dark font-semibold h-12">
        <Send className="w-4 h-4 ml-2" />
        {loading ? "جاري الإرسال..." : "أرسل طلبك"}
      </Button>
    </form>
  );
};

export default LeadForm;
