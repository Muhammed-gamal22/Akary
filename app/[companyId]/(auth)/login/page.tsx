import Link from "next/link";
import { Building2, ArrowLeft } from "lucide-react";
import LoginForm from "@/components/register/LoginForm";
import axios from "axios";
import Image from "next/image";

const Login = async ({ params }: { params: Promise<{ companyId: string }> }) => {
    const { companyId } = await params
    const resData = await axios.get(`
        ${process.env.NEXT_PUBLIC_API_BASE_URL}/website-settings/public/${companyId}`)
    const { websiteSettings } = resData.data
    const { name } = resData.data
    const { logo } = websiteSettings
    return (
        <div className="min-h-screen bg-[hsl(220_30%_7%)] text-[hsl(40_30%_95%)] font-body flex items-center justify-center p-6">
            <div className="w-full max-w-md">
                <Link href="/" className="flex items-center gap-3 mb-8 justify-center">
                    {logo?.url &&
                        <Image src={logo?.url} alt="Logo" width={40} height={40} className="rounded-md object-contain" />
                    }
                    {!logo.url && <div className="w-11 h-11 rounded-xl gold-gradient flex items-center justify-center luxury-shadow">
                        <Building2 color="black" />
                    </div>}
                    <div>
                        <h1 className="font-heading font-bold text-xl">{name}</h1>
                    </div>
                </Link>
                <LoginForm companyId={companyId} />
                <Link href={`/${companyId}`} className="mt-6 flex items-center gap-1 text-xs text-[hsl(40_10%_65%)] hover:text-[hsl(40_70%_60%)] justify-center">
                    <ArrowLeft className="w-3 h-3" />
                    العودة للموقع
                </Link>
            </div>
        </div>
    );
};

export default Login;
