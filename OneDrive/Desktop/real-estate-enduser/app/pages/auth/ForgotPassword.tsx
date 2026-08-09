import { useState } from "react";
import { Link } from "react-router-dom";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Building2, Mail, ArrowLeft, CheckCircle2 } from "lucide-react";

const schema = z.object({ email: z.string().trim().email("بريد غير صالح").max(255) });

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse({ email });
    if (!r.success) return toast.error(r.error.issues[0].message);
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); toast.success("تم إرسال رابط إعادة التعيين"); }, 700);
  };

  return (
    <div className="min-h-screen bg-[hsl(220_30%_7%)] text-[hsl(40_30%_95%)] font-body flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-3 mb-8 justify-center">
          <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center luxury-shadow">
            <Building2 className="w-5 h-5 text-[hsl(220_30%_10%)]" />
          </div>
          <h1 className="font-heading font-bold text-xl">عقاري</h1>
        </Link>

        <div className="lux-card rounded-2xl p-8 luxury-shadow">
          {sent ? (
            <div className="text-center">
              <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7 text-[hsl(220_30%_10%)]" />
              </div>
              <h2 className="text-2xl font-heading font-bold mb-2">افحص بريدك</h2>
              <p className="text-sm text-[hsl(40_15%_85%)] mb-6">
                أرسلنا رابط إعادة التعيين إلى <span className="gold-text">{email}</span>. الرابط صالح لمدة ساعة.
              </p>
              <Button asChild className="w-full gold-gradient text-[hsl(220_30%_10%)] font-semibold h-12">
                <Link to="/login">العودة لتسجيل الدخول</Link>
              </Button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-heading font-bold mb-2">نسيت كلمة المرور؟</h2>
              <p className="text-sm text-[hsl(40_10%_65%)] mb-6">أدخل بريدك وسنرسل لك رابط إعادة التعيين.</p>
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className="text-xs text-[hsl(40_10%_65%)] mb-1.5 block">البريد الإلكترونى</label>
                  <div className="relative">
                    <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[hsl(40_10%_65%)]" />
                    <input
                      dir="ltr"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      maxLength={255}
                      required
                      className="w-full bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg pr-10 pl-4 py-3 text-sm text-white outline-none focus:border-[hsl(40_70%_60%)]"
                    />
                  </div>
                </div>
                <Button type="submit" disabled={loading} className="w-full gold-gradient text-[hsl(220_30%_10%)] font-semibold h-12">
                  {loading ? "جارٍ الإرسال..." : "أرسل رابط إعادة التعيين"}
                </Button>
              </form>
              <Link to="/login" className="mt-6 flex items-center gap-1 text-xs text-[hsl(40_10%_65%)] hover:text-[hsl(40_70%_60%)] justify-center">
                <ArrowLeft className="w-3 h-3" /> العودة لتسجيل الدخول
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
