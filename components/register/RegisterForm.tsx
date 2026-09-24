"use client"
import { useState } from 'react';
import { toast } from 'sonner';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { Button } from '../ui/button';
import { z } from 'zod';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import CustomInput from '@/customs/CustomInput';
import { FormProvider, useForm } from 'react-hook-form';
import { UserRegisterRules } from '@/constants';
import { RegisterInterface } from '@/types';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Error from 'next/error';
const RegisterForm = () => {
    const { companyId } = useParams()
    const [loading, setLoading] = useState(false)
    const router = useRouter()
    const form = useForm<RegisterInterface>({
        mode: "onChange",
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            password: "",
            confirm_password: ""
        },
    })

    const handleSubmit = async (data: RegisterInterface) => {
        try {
            setLoading(true)
            const res = await axios.post(
                `/api?url=customers/${companyId}/register`,
                data
            );
            if (res.status === 201) {
                toast.success("تم إنشاء الحساب بنجاح")
                form.reset()
                setLoading(false)
                router.push(`/${companyId}/login`)
            }
        } catch (e: any) {
            setLoading(false)
            toast.error(e?.response?.data?.message || "حدث خطأ أثناء إنشاء الحساب")
        }


    };


    return (
        <div className="lux-card rounded-2xl p-8 luxury-shadow">
            <h2 className="text-2xl font-heading font-bold mb-2">إنشاء حساب جديد</h2>
            <p className="text-sm text-[hsl(40_10%_65%)] mb-6">سجّل لمتابعة العقارات وحفظ المفضلة وحجز المعاينات.</p>
            <FormProvider {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                    <CustomInput
                        type='text'
                        className='text-black!'
                        name='name'
                        rules={UserRegisterRules.name}
                        placeholder="الاسم"
                    />
                    <CustomInput
                        type='email'
                        className='text-black!'
                        name='email'
                        rules={UserRegisterRules.email}
                        placeholder="البريد الالكتروني"
                    />
                    <CustomInput
                        type='tel'
                        name='phone'
                        className='text-black!'
                        rules={UserRegisterRules.phone}
                        placeholder="رقم الهاتف"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <CustomInput
                            className='text-black!'
                            type='password'
                            name='password'
                            rules={UserRegisterRules.password}
                            placeholder="كلمة المرور"
                        />
                        <CustomInput
                            className='text-black!'
                            type='password'
                            name='confirm_password'
                            rules={UserRegisterRules.confirm_password}
                            placeholder="تأكيد كلمة المرور"
                        />
                    </div>

                    <Button type="submit" disabled={loading} className="w-full 
                    cursor-pointer! gold-gradient 
                    text-[hsl(220_30%_10%)] 
                    font-semibold h-12">
                        <UserPlus className="w-4 h-4 ml-2" />
                        {loading ? "جارٍ إنشاء الحساب..." : "إنشاء الحساب"}
                    </Button>
                </form>
            </FormProvider>
            <div className="mt-6 pt-6 border-t border-[hsl(40_30%_25%/0.2)] text-center">
                <p className="text-sm text-[hsl(40_15%_85%)]">
                    لديك حساب بالفعل؟{" "}
                    <Link href={`/${companyId}/login`} className="gold-text font-semibold hover:underline">تسجيل الدخول</Link>
                </p>
            </div>

        </div>
    )
}

export default RegisterForm