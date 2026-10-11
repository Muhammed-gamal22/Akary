export interface Property {
    _id: string;
    company_id: string;
    property_name: string;
    property_type: string;
    property_status: string;
    property_location: string;
    property_location_lat: number;
    property_location_lng: number;
    property_description: string;
    property_beds: number;
    property_baths: number;
    property_space: number;
    property_price: number;
    property_photos: PropertyPhoto[];
    createdAt: string;
    updatedAt: string;
    __v: number;
}

export interface PropertyPhoto {
    public_id: string;
    url: string;
    _id: string;
}
export interface ProjectType {
    _id: string;
    label: string;
    value:
    | "سكني"
    | "تجاري"
    | "إداري"
    | "طبي"
    | "فندقي / سياحي"
    | "صناعي"
    | "أراضي"
    | "متعدد الاستخدامات"
    | "مشاريع متخصصة";
    createdAt: string;
    updatedAt: string;
}
export interface ProjectObj {
    _id: string;
    company_id: string;
    project_type: ProjectType;
    project_name: string;
    project_status: "قيد التنفيذ" | "مكتمل" | "تخطيط";
    project_location: string;
    totalUnits: number;
    soldUnits: number;
    totalPrice: number;
    progress: number;
    location_lat: number;
    location_lng: number;
    project_start_date: string;
    project_delivery_date: string;
    project_manager: string;
    createdAt: string;
    updatedAt: string;
}
export interface ServiceItems {
    title: string;
    icon: string;
    description: string;
    features: { title: string }[];
}

export interface ContactInfoInterface {
    address?: string;
    phone?: string;
    email?: string;
    website?: string;
}
export interface SocialLinks {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    twitter?: string;
    whatsapp?: string;
    youtube?: string;
}
export interface LeadFormProps {
    client_name: string,
    client_phone: string,
    client_email: string,
    client_address: string,
    property_interest: string,
    notes: string,
}
export interface websiteSettingsProps {

    about: {
        title: string;
        subtitle: string;
        description: string;
    };
    story: {
        title: string;
        subtitle: string;
        description: string;
        points: string[];
    };
    statistics: {
        year_of_establishment: string;
        happy_customer: string;
        property_for_sale: string;
        good_property_buy: string;
    };
    services: {
        title: string;
        description: string;
        items: ServiceItems[];
    };
    values: {
        title: string;
        description: string;
        subtitle: string;
        items: {
            _id: string;
            title: string;
            description: string;
            icon: string;
        }[];
    };
}
export interface TeamInterface {
    user_name: string;
    user_email: string;
    user_role: string;
    phone: string;
    user_status: string
    _id: string
}
export interface RegisterInterface {
    name: string
    email: string
    phone: string
    password: string
    confirm_password: string
}
export interface LoginInterface {
    email: string
    password: string
}


export interface ReservationCustomer {
    _id: string;
    company_id: string;
    name: string;
    email: string;
    phone: string;
    [key: string]: unknown;
}

export interface ReservationProperty {
    _id: string;
    company_id: string;
    property_name: string;
    property_type: string;
    property_status: string;
    [key: string]: unknown;
}

export type PaymentStatus = "pending" | "paid" | "failed";

export type ReservationStatus =
    | "pending"
    | "confirmed"
    | "cancelled";

export interface Reservation {
    _id: string;
    company_id: string;
    customer: ReservationCustomer;
    property: ReservationProperty;
    depositAmount: number;
    currency: string;
    paymentStatus: PaymentStatus;
    reservationStatus: ReservationStatus;
    stripeSessionId: string | null;
    stripePaymentIntentId: string | null;
    completedAt: string | null;
    createdAt: string;
    updatedAt: string;
    __v?: number;
}
