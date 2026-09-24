"use client"
import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { LeadFormProps } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import CustomInput from "@/customs/CustomInput";
import CustomTextArea from "@/customs/CustomTextArea";
import axios from "axios";
import { useParams } from "next/navigation";




const LeadForm = () => {
  const [loading, setLoading] = useState(false);
  const { companyId } = useParams()
  const methods = useForm<LeadFormProps>({
    mode: "onChange",
    defaultValues: {
      client_name: "",
      client_phone: "",
      client_email: "",
      client_address: "",
      property_interest: "",
      notes: "",
    }
  })

  const onSubmit = async (data: LeadFormProps) => {
    setLoading(true);

    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/clients/public/${companyId}`, {
        company_id: companyId,
        client_name: data.client_name,
        client_phone: data.client_phone,
        client_email: data.client_email,
        client_address: data.client_address,
        property_interest: data.property_interest,
        notes: data.notes,
      }, {});

      if (res.status === 201) {
        toast.success("تم استلام طلبك بنجاح! سنتواصل معك قريباً");
        methods.reset();
      }

      //  if(res.status === 200){
      //   toast.success("تم استلام طلبك بنجاح! سنتواصل معك قريباً");
      //   form.reset();
      //  }
    } catch (error: any) {

      toast.error(error?.response?.data?.message || "حدث خطأ، حاول مرة أخرى لاحقاً");
    } finally {
      setLoading(false);
    }
    // e.preventDefault();
    // const result = leadSchema.safeParse(form);
    // if (!result.success) {
    //   toast.error(result.error.issues[0].message);
    //   return;
    // }

    // setTimeout(() => {
    //   setLoading(false);
    //   toast.success("تم استلام طلبك بنجاح! سنتواصل معك قريباً");
    //   setForm({ name: "", phone: "", email: "", message: "" });
    // }, 800);
  };

  const inputCls =
    "w-full bg-lux-bg-darker border border-lux-border/30 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-lux-gold placeholder:text-lux-muted-subtle transition-colors";

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-3">
        {/* {!compact && propertyTitle && (
          <div className="text-xs text-lux-gold bg-lux-gold/8 border gold-border rounded-lg p-3">
            استفسار عن: {propertyTitle}
          </div>
        )} */}
        <CustomInput
          name="client_name"
          placeholder="اسم العميل "
          type="text"
          rules={{
            required: "اسم العميل مطلوب",
            minLength: { value: 2, message: "اسم العميل قصير جداً" },
            maxLength: { value: 100, message: "اسم العميل طويل جداً" },
          }}
        />
        <CustomInput
          name="client_phone"
          placeholder="رقم الجوال"
          type="tel"
          rules={{
            required: "رقم الجوال مطلوب",
            pattern: {
              value: /^[0-9+\-\s()]{8,20}$/,
              message: "رقم جوال غير صالح",
            },
          }}
          dir="ltr"
        />
        <CustomInput
          name="client_address"
          placeholder="عنوان العميل"
          rules={{ required: "عنوان العميل مطلوب" }} />
        <CustomInput
          name="client_email"
          placeholder="البريد الإلكتروني"
          type="email"
          rules={{
            required: "البريد الإلكتروني مطلوب",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "البريد غير صالح",
            },
          }}
          maxLength={255}
        />
        <CustomInput
          rules={{ required: "العقار المهتم به" }}
          type="text"
          name="property_interest"
          placeholder="العقار المهتم به"
        />
        <CustomTextArea
          name="notes"
          placeholder="ملاحظات"
          rules={{
            required: "الملاحظات مطلوبة",
            maxLength: { value: 1000, message: "الرسالة طويلة جداً" },
          }}
        />
        <Button type="submit" disabled={loading} className="w-full gold-gradient text-lux-text-dark font-semibold h-12">
          <Send className="w-4 h-4 ml-2" />
          {loading ? "جاري الإرسال..." : "أرسل طلبك"}
        </Button>
      </form>
    </FormProvider>
  );
};

export default LeadForm;
