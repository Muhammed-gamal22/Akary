"use client"
import CustomInput from '@/customs/CustomInput'
import { LoginInterface } from '@/types'
import { Button } from '@base-ui/react/button'
import { LogIn } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import axios from "axios";
import { toast } from 'sonner';
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
const LoginForm = ({ companyId }: { companyId: string }) => {
    const [loading, setLoading] = useState(false);
    const router = useRouter()
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl");
    const methods = useForm<LoginInterface>({
        mode: "onChange",
        defaultValues: {
            email: "",
            password: ""
        }
    })
    const onSubmit = async (data: LoginInterface) => {
        try {
            setLoading(true)
            const res = await axios.post(
                `/api?url=customers/${companyId}/login`,
                data
            );
            if (res.status === 200) {
                toast.success("تم تسجيل الدخول بنجاح")
                if (callbackUrl?.includes("properties")) {
                    const newPathname = callbackUrl?.replace(
                        /^\/([^/]+)\/properties\//,
                        "/$1/app/properties/"
                    );
                    window.location.href = newPathname || "/"
                } else {
                    const callbackUrl = new URLSearchParams(window.location.search).get("callbackUrl");
                    window.location.href = callbackUrl || `/${companyId}/app/home`;
                }

            } else {
                toast.error(res.data.message)
                setLoading(false)
            }
        } catch (e: any) {
            setLoading(false)
            toast.error(e?.response?.data?.message || "حدث خطأ أثناء إنشاء الحساب")
        }
    };
    return (
        <div className="lux-card rounded-2xl p-8 luxury-shadow">
            <h2 className="text-2xl font-heading font-bold mb-2">أهلاً بعودتك</h2>
            <p className="text-sm text-[hsl(40_10%_65%)] mb-6">سجّل دخولك للوصول إلى لوحة تحكم شركتك.</p>
            <FormProvider {...methods}>
                <form onSubmit={methods.handleSubmit(onSubmit)}
                    className="space-y-4">
                    <CustomInput
                        placeholder='البريد الإلكتروني'
                        rules={{
                            required: "البريد الإلكتروني مطلوب",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "البريد الإلكتروني غير صحيح"
                            }
                        }} name="email" />

                    <CustomInput
                        placeholder='كلمة المرور'
                        type="password"
                        rules={{
                            required: "كلمة المرور مطلوبة",
                            minLength: {
                                value: 6,
                                message: "كلمة المرور قصيرة"
                            }
                        }} name="password" />

                    {/* <div className="flex items-center justify-between text-xs">
                        <label className="flex items-center gap-2 text-[hsl(40_15%_85%)]">
                            <input type="checkbox" className="accent-[hsl(40_70%_60%)]" />
                            تذكّرنى
                        </label>
                        <Link href="/forgot-password" className="gold-text hover:underline">نسيت كلمة المرور؟</Link>
                    </div> */}

                    <Button type="submit" disabled={loading}
                        className="w-full rounded-md flex items-center justify-center  cursor-pointer gold-gradient text-[hsl(220_30%_10%)] font-semibold h-12">
                        <LogIn className="w-4 h-4 ml-2" />
                        {loading ? "جارٍ الدخول..." : "تسجيل الدخول"}
                    </Button>
                </form>
            </FormProvider>

            <div className="mt-6 pt-6 border-t border-[hsl(40_30%_25%/0.2)] text-center">
                <div className="text-sm text-[hsl(40_15%_85%)]">
                    ليس لديك حساب؟{" "}
                    <Link href={`/${companyId}/signup`}
                        className="gold-text cursor-pointer font-semibold hover:underline">قم بالتسجيل
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default LoginForm