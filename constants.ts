import { CircleDollarSign } from "lucide-react";
import { Building2, Home, Users, MapPin, Hotel, Warehouse, Store, Landmark, KeyRound, DoorOpen, BedDouble, Bath, Ruler, Layers3, UserRound, BriefcaseBusiness, Handshake, ShieldCheck, BadgeCheck, FileText, ClipboardList, Wallet, TrendingUp, ChartNoAxesCombined } from "lucide-react";

export const realEstateIcons = [
    { name: "Building2", icon: Building2 },
    { name: "Home", icon: Home },
    { name: "Users", icon: Users },
    { name: "MapPin", icon: MapPin },
    { name: "Hotel", icon: Hotel },
    { name: "Warehouse", icon: Warehouse },
    { name: "Store", icon: Store },
    { name: "Landmark", icon: Landmark },
    { name: "KeyRound", icon: KeyRound },
    { name: "DoorOpen", icon: DoorOpen },
    { name: "BedDouble", icon: BedDouble },
    { name: "Bath", icon: Bath },
    { name: "Ruler", icon: Ruler },
    { name: "Layers3", icon: Layers3 },
    { name: "UserRound", icon: UserRound },
    { name: "BriefcaseBusiness", icon: BriefcaseBusiness },
    { name: "Handshake", icon: Handshake },
    { name: "ShieldCheck", icon: ShieldCheck },
    { name: "BadgeCheck", icon: BadgeCheck },
    { name: "FileText", icon: FileText },
    { name: "ClipboardList", icon: ClipboardList },
    { name: "Wallet", icon: Wallet },
    { name: "CircleDollarSign", icon: CircleDollarSign },
    { name: "TrendingUp", icon: TrendingUp },
    { name: "ChartNoAxesCombined", icon: ChartNoAxesCombined },
];
export const plans = [
    {
        name: "أساسي",
        tagline: "للشركات الناشئة والفرق الصغيرة",
        monthly: 299,
        yearly: 249,
        features: [
            "حتى 100 عقار",
            "5 مستخدمين",
            "CRM أساسى للعملاء",
            "تقارير شهرية",
            "دعم بريدى",
        ],
        cta: "ابدأ التجربة",
        highlight: false,
    },
    {
        name: "احترافي",
        tagline: "الأكثر شعبية للشركات النامية",
        monthly: 699,
        yearly: 579,
        features: [
            "حتى 1,000 عقار",
            "20 مستخدم",
            "CRM متقدم + أتمتة",
            "تقارير حية غير محدودة",
            "تكامل واتساب وإيميل",
            "موقع عام لشركتك",
            "دعم أولوية",
        ],
        cta: "ابدأ التجربة",
        highlight: true,
    },
    {
        name: "مؤسسي",
        tagline: "للشركات الكبرى ومتعددة الفروع",
        monthly: 1499,
        yearly: 1249,
        features: [
            "عقارات ومستخدمين بلا حدود",
            "أدوار وصلاحيات مخصصة",
            "SLA + مدير حساب مخصص",
            "تكاملات API مخصصة",
            "تدريب الفريق فى الموقع",
            "دعم 24/7 هاتف وواتساب",
        ],
        cta: "تواصل مع المبيعات",
        highlight: false,
    },
];

export const faqs = [
    { q: "هل يمكنني تغيير الباقة لاحقاً؟", a: "نعم، يمكنك الترقية أو التخفيض فى أى وقت من داخل لوحة التحكم." },
    { q: "ماذا يحدث بعد التجربة المجانية؟", a: "تختار الباقة المناسبة أو نتوقف بدون خصم أى مبالغ." },
    { q: "هل بياناتى فى أمان؟", a: "نستخدم تشفير من الدرجة الأولى ونسخ احتياطى يومى وسجلات نشاط كاملة." },
];


export const UserRegisterRules = {
    name: {
        required: "الاسم مطلوب",
        minLength: { value: 2, message: "الاسم يجب أن يكون أكثر من حرفين" },
        maxLength: { value: 100, message: "الاسم يجب أن يكون أقل من 100 حرف" },
    },

    email: {
        required: "البريد الإلكتروني مطلوب",
        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "البريد الإلكتروني غير صحيح" },
    },

    phone: {
        required: "رقم الهاتف مطلوب",
        minLength: { value: 9, message: "رقم الهاتف يجب أن يكون أكثر من 9 أرقام" },
        maxLength: { value: 20, message: "رقم الهاتف يجب أن يكون أقل من 20 رقم" },
        pattern: { value: /^[0-9+\-\s()]+$/, message: "رقم الهاتف غير صحيح" },
    },

    password: {
        required: "كلمة المرور مطلوبة",
        minLength: { value: 8, message: "كلمة المرور يجب أن تكون أكثر من 8 أحرف" },
        maxLength: { value: 100, message: "كلمة المرور يجب أن تكون أقل من 100 حرف" },
    },

    confirm_password: {
        required: "كلمة المرور مطلوبة",
        validate: (value: string, { password }: { password: string }) => {
            if (value !== password) {
                return "كلمة المرور غير متطابقة";
            }
        },
    },
};
