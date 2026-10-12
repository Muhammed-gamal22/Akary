"use client";
import CustomInput from '@/customs/CustomInput'
import { CreditCard } from 'lucide-react'
import Link from 'next/link'
import { FormProvider, useForm } from "react-hook-form"
import { useParams, usePathname, useRouter } from 'next/navigation'
import axios, { AxiosError } from 'axios';
import { toast } from 'sonner';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getData } from '@/services/services';
import { Property } from '@/types';
const BookingCard = ({ property, token }: { property?: Property, token?: string }) => {
    const { companyId } = useParams<{ companyId: string }>()
    const pathName = usePathname()
    const router = useRouter()
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const returnUrl = `${pathName}`;
    const { data: resData } = useQuery({
        queryKey: ["bookings", property?._id],
        queryFn: () => axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/bookings/${property?._id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }),
        enabled: !!token && !!property?._id,
    })
    console.log(resData)
    const methods = useForm({
        defaultValues: {
            name: "",
            phone: "",
            email: "",
            date: "",
            time: "",
            message: ""
        }
    })
    const submit = (data: any) => {
        console.log(data)
    }
    const reserveProperty = async () => {
        if (token) {
            try {
                setIsLoading(true)
                const resData = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/bookings/checkout-session/${property?._id}`, {},
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                )
                if (resData.status === 200) {
                    setIsLoading(false)
                    window.location.href = resData.data.session.url
                } else {
                    toast.error(resData.data.message);
                    setIsLoading(false)
                }
            } catch (error) {
                if (error instanceof AxiosError) {
                    const errResData = error.response?.data;
                    setIsLoading(false)
                    if (typeof errResData === 'string') {
                        try {
                            const parsed = JSON.parse(errResData);
                            if (parsed.status === 'error' && parsed.message) {
                                toast.error(parsed.message);
                            }
                        } catch {
                            toast.error("حدث خطأ أثناء الحجز");
                        }
                    } else if (errResData?.message) {
                        toast.error(errResData.message);
                    } else {
                        toast.error("حدث خطأ أثناء الحجز");
                    }
                } else {
                    toast.error("حدث خطأ أثناء الحجز");
                }
            }
        } else {
            router.push(`/${companyId}/login?callbackUrl=${encodeURIComponent(returnUrl)}`)
        }
    }
    return (
        <aside className="space-y-5 relative z-9999 ">
            <div className="lux-card rounded-2xl p-6 sticky top-28">
                {/* <p className="text-3xl font-heading font-bold gold-text mb-1">{fmtPrice(p.price)} <span className="text-sm text-[hsl(40_15%_65%)] font-normal">ر.س</span></p> */}
                {/* <p className="text-xs text-[hsl(40_15%_65%)] mb-5">{Math.round(p.price / Math.max(p.area, 1)).toLocaleString("ar-SA")} ر.س / م²</p> */}
                <FormProvider {...methods}>
                    <form onSubmit={methods.handleSubmit(submit)} className="space-y-3">
                        {!token && <>
                            <CustomInput className='text-white!' rules={{
                                required: "الاسم الكامل مطلوب",
                                minLength: {
                                    value: 3,
                                    message: "الاسم الكامل يجب أن يكون 3 أحرف على الأقل",
                                },
                            }} name="name" placeholder="الاسم الكامل" />
                            <CustomInput className='text-white!' rules={{
                                required: "رقم الجوال مطلوب",
                                minLength: {
                                    value: 3,
                                    message: "رقم الجوال يجب أن يكون 3 أرقام على الأقل",
                                },
                            }} name="phone" placeholder="رقم الجوال" />
                            <CustomInput className='text-white!' rules={{
                                required: "البريد الإلكترونى مطلوب",
                                minLength: {
                                    value: 3,
                                    message: "البريد الإلكترونى يجب أن يكون 3 أحرف على الأقل",
                                },
                            }} name="email" placeholder="البريد الإلكترونى" />
                            <div className="grid grid-cols-2 gap-3">
                                <CustomInput className='text-white!' rules={{
                                    required: "التاريخ مطلوب",
                                    minLength: {
                                        value: 3,
                                        message: "التاريخ يجب أن يكون 3 أحرف على الأقل",
                                    },
                                }} name="date" placeholder="التاريخ" />
                                <CustomInput className='text-white!' rules={{
                                    required: "الوقت مطلوب",
                                    minLength: {
                                        value: 3,
                                        message: "الوقت يجب أن يكون 3 أحرف على الأقل",
                                    },
                                }} name="time" placeholder="الوقت" />
                            </div>
                            <CustomInput className='text-white!' rules={{
                                required: "الملاحظات مطلوبة",
                                minLength: {
                                    value: 3,
                                    message: "الملاحظات يجب أن تكون 3 أحرف على الأقل",
                                },
                            }} name="message" placeholder="ملاحظات إضافية..." />
                        </>}
                        <button onClick={() => {
                            if (token) {
                                router.push(`/${companyId}/app/contact`)
                            }
                        }} type={`${!token ? "button" : "submit"}`} className="cursor-pointer w-full h-12 rounded-xl gold-gradient text-[hsl(220_30%_10%)] font-semibold hover:opacity-90">
                            اطلب معاينة
                        </button>
                    </form>
                </FormProvider>
                {property?.property_status === "متاح" && <button
                    onClick={reserveProperty}
                    disabled={isLoading}
                    className="mt-3 w-full h-12 cursor-pointer rounded-xl border border-[hsl(40_65%_55%/0.5)] text-[hsl(40_70%_60%)] font-semibold flex items-center justify-center gap-2 hover:bg-[hsl(40_65%_55%/0.08)]"
                >
                    {isLoading ? (
                        <>
                            <CreditCard className="w-4 h-4 animate-spin" />
                            <span>جاري التحويل...</span>
                        </>
                    ) : (

                        <>
                            <CreditCard className="w-4 h-4" />
                            <span>احجز الآن بعربون</span>
                        </>

                    )}
                </button>}
                {/* <div className="grid grid-cols-2 gap-3 mt-4">
                    <a href={`tel:${company?.phone ?? ""}`} className="h-11 rounded-xl border border-[hsl(40_30%_25%/0.4)] flex items-center justify-center gap-2 text-sm text-[hsl(40_20%_85%)] hover:border-[hsl(40_65%_55%/0.6)]">
                        <Phone className="w-4 h-4" /> اتصال
                    </a>
                    <a
                        href={`https://wa.me/?text=${encodeURIComponent(`استفسار عن: ${p.title}`)}`}
                        target="_blank" rel="noreferrer"
                        className="h-11 rounded-xl border border-emerald-500/30 text-emerald-400 flex items-center justify-center gap-2 text-sm hover:bg-emerald-500/10"
                    >
                        <MessageCircle className="w-4 h-4" /> واتساب
                    </a>
                </div> */}
            </div>
        </aside>
    )
}

export default BookingCard