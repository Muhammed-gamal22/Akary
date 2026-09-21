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
