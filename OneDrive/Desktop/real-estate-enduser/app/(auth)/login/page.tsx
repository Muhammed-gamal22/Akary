"use client"
import { useState } from "react";

import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Building2, LogIn, Eye, EyeOff, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

const schema = z.object({
    email: z.string().trim().email("بريد غير صالح").max(255),
    password: z.string().min(6, "كلمة المرور قصيرة").max(100),
});

const Login = () => {
    const { login } = useAuth();
    const router = useRouter();
    const [form, setForm] = useState({ email: "", password: "" });
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        const r = schema.safeParse(form);
        if (!r.success) return toast.error(r.error.issues[0].message);
        setLoading(true);
        try {
            const user = await login(form.email, form.password);
            toast.success(`مرحباً ${user.fullName}`);
            router.push("/Home");
        } finally {
            setLoading(false);
        }
    };

    const inputCls =
        "w-full bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[hsl(40_70%_60%)] placeholder:text-[hsl(40_10%_55%)]";

    return (
        <div className="min-h-screen bg-[hsl(220_30%_7%)] text-[hsl(40_30%_95%)] font-body flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                <Link href="/" className="flex items-center gap-3 mb-8 justify-center">
                    <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center luxury-shadow">
                        <Building2 className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                    </div>
                    <div>
                        <h1 className="font-heading font-bold text-xl">عقاري</h1>
                        <p className="text-[10px] tracking-[0.2em] uppercase gold-text font-semibold">REAL ESTATE SAAS</p>
                    </div>
                </Link>

                <div className="lux-card rounded-2xl p-8 luxury-shadow">
                    <h2 className="text-2xl font-heading font-bold mb-2">أهلاً بعودتك</h2>
                    <p className="text-sm text-[hsl(40_10%_65%)] mb-6">سجّل دخولك للوصول إلى لوحة تحكم شركتك.</p>

                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <label className="text-xs text-[hsl(40_10%_65%)] mb-1.5 block">البريد الإلكترونى</label>
                            <input dir="ltr" type="email" className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" maxLength={255} required />
                        </div>
                        <div>
                            <label className="text-xs text-[hsl(40_10%_65%)] mb-1.5 block">كلمة المرور</label>
                            <div className="relative">
                                <input dir="ltr" type={showPw ? "text" : "password"} className={inputCls} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" maxLength={100} required />
                                <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(40_10%_65%)]">
                                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-xs">
                            <label className="flex items-center gap-2 text-[hsl(40_15%_85%)]">
                                <input type="checkbox" className="accent-[hsl(40_70%_60%)]" />
                                تذكّرنى
                            </label>
                            <Link href="/forgot-password" className="gold-text hover:underline">نسيت كلمة المرور؟</Link>
                        </div>

                        <Button type="submit" disabled={loading} className="w-full gold-gradient text-[hsl(220_30%_10%)] font-semibold h-12">
                            <LogIn className="w-4 h-4 ml-2" />
                            {loading ? "جارٍ الدخول..." : "تسجيل الدخول"}
                        </Button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-[hsl(40_30%_25%/0.2)] text-center">
                        <p className="text-sm text-[hsl(40_15%_85%)]">
                            ليس لديك حساب؟{" "}
                            <Link href="/signup" className="gold-text font-semibold hover:underline">ابدأ تجربة مجانية</Link>
                        </p>
                    </div>
                </div>

                <Link href="/" className="mt-6 flex items-center gap-1 text-xs text-[hsl(40_10%_65%)] hover:text-[hsl(40_70%_60%)] justify-center">
                    <ArrowLeft className="w-3 h-3" />
                    العودة للموقع
                </Link>
            </div>
        </div>
    );
};

export default Login;
