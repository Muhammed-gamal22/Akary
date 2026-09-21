'use client';
import { useState } from "react";
import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Building2, LogIn, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import CustomInput from "@/customs/CustomInput";


const schema = z.object({
    email: z.string().trim().email("بريد غير صالح").max(255),
    password: z.string().min(6, "كلمة المرور قصيرة").max(100),
});

const Login = () => {
    // const pathName = usePathname() as any;
    // const from = pathName.state?.from as string | undefined;
    const [form, setForm] = useState({ email: "", password: "" });
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            email: "",
            password: ""
        }
    })
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        const r = schema.safeParse(form);
        if (!r.success) return toast.error(r.error.issues[0].message);
        setLoading(true);
        try {
            // const user = await login(form.email, form.password);
            // toast.success(`مرحباً ${user.fullName}`);
            // navigate(from ?? "/app");
        } finally {
            setLoading(false);
        }
    };

    const inputCls =
        "w-full bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[hsl(40_70%_60%)] placeholder:text-[hsl(40_10%_55%)]";
    const onSubmit = (data: any) => {
        console.log(data)
    }

    const methods = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            email: "",
            password: ""
        }
    })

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
                    <FormProvider {...methods}>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <CustomInput rules={{
                                required: "البريد الإلكتروني مطلوب",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "البريد الإلكتروني غير صحيح"
                                }
                            }} name="email" />

                            <CustomInput rules={{
                                required: "كلمة المرور مطلوبة",
                                minLength: {
                                    value: 6,
                                    message: "كلمة المرور قصيرة"
                                }
                            }} name="password" />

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
                    </FormProvider>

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
