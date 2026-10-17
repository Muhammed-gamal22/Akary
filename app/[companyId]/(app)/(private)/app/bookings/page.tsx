import Link from "next/link";
import { CalendarCheck2, ArrowUpLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Booking from "@/components/bookings/Booking";
import axios from "axios";
import { cookies } from "next/headers";
export default async function Bookings({ params }: {
    params: { companyId: string }
}) {
    const { companyId } = await params;
    const cookieStore = await cookies();
    const apiToken = cookieStore.get("token")?.value;
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/bookings`, {
        headers: {
            "Authorization": `Bearer ${apiToken}`,
        }
    })
    const { reservations } = res.data as { reservations: any[] };
    // const [filter, setFilter] = useState<string>("الكل");
    // const [search, setSearch] = useState("");
    // const [sort, setSort] = useState("newest");
    return (<>
        <div className="text-reservation-text space-y-7">
            {/* <div className="flex flex-wrap items-center justify-between gap-3 border-b border-reservation-border/50 pb-5">
                <p className="text-sm text-reservation-muted flex items-center gap-2"><CalendarCheck2 className="size-4 text-reservation-gold" /> {examples ? "حجوزات توضيحية — لا توجد مدفوعات أو حجوزات فعلية" : "حجوزات تجريبية لهذه الجلسة — لا يتم تحصيل أي مبالغ"}</p>
                <label className="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" checked={examples} onChange={(e) => { setExamples(e.target.checked); setFilter("الكل"); }} className="accent-reservation-gold size-4" /> عرض أمثلة</label>
            </div> */}

            {/* <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-b border-reservation-border/50 pb-7">
                {[{ label: "إجمالي الحجوزات", value: 
                items.length.toLocaleString("ar-SA"), icon: CalendarCheck2 }, 
                { label: "حجوزات نشطة", value: active.length.toLocaleString("ar-SA"), 
                icon: Clock3 }, { label: "إجمالي العربون النشط", value: money(active.reduce((sum, item) => sum + item.deposit, 0)), 
                icon: CreditCard }].map((stat) =>
                    <div key={stat.label} className="flex items-center gap-4"><stat.icon className="size-6 text-reservation-gold shrink-0" /><div><p className="text-sm text-reservation-muted mb-1">{stat.label}</p><p className="text-2xl font-heading font-bold">{stat.value}</p></div></div>
                )}
            </div> */}

            {/* <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                <div role="tablist" aria-label="حالة الحجز" className="flex gap-1 overflow-x-auto border-b border-reservation-border/50">
                    {filters.map((value) => <Button key={value} role="tab" 
                    
                    aria-selected={filter === value} variant="ghost" 
                    onClick={() => setFilter(value)} className={`rounded-none 
                    border-b-2 px-4 hover:bg-reservation-surface 
                    hover:text-reservation-gold ${filter === value ? "border-reservation-gold text-reservation-gold" : "border-transparent text-reservation-muted"}`}>{value} <span className="text-xs">{value === "الكل" ? items.length : items.filter((item) => item.status === value).length}</span></Button>)}
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative"><Search className="absolute right-3 top-3 size-4 text-reservation-muted" /><input aria-label="بحث الحجوزات" placeholder="اسم العقار أو رقم الحجز" value={search} onChange={(e) => setSearch(e.target.value)} className="h-10 w-full sm:w-60 rounded-md bg-reservation-surface border border-reservation-border pr-9 pl-3 text-sm focus:outline-none focus:ring-1 focus:ring-reservation-gold" /></div>
                    <select aria-label="ترتيب الحجوزات" value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 rounded-md bg-reservation-surface border border-reservation-border px-3 text-sm"><option value="newest">الأحدث أولاً</option><option value="oldest">الأقدم أولاً</option></select>
                </div>
            </div> */}

            <div className="space-y-4">
                {reservations.map((reservation) => {
                    return reservation.stripePaymentIntentId && <Booking key={reservation._id}
                        reservation={reservation} />
                })}
                {/* {visible.length === 0 && <div className="py-16 text-center"><CalendarCheck2 className="size-12 text-reservation-gold mx-auto mb-5" /><h3 className="font-heading text-xl font-bold mb-3">{items.length === 0 ? "عقارك القادم ينتظرك" : "لا توجد حجوزات مطابقة"}</h3><p className="text-sm text-reservation-muted mb-6">{items.length === 0 ? "لم تحجز أي عقار بعد." : "جرّب تغيير البحث أو حالة الحجز."}</p><Button asChild variant="luxury"><Link to="/app/properties">تصفح العقارات <ArrowUpLeft /></Link></Button></div>} */}
            </div>
        </div>

        {/* <Dialog open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
            <DialogContent dir="rtl" className="bg-reservation-surface text-reservation-text border-reservation-border max-h-[85vh] overflow-y-auto max-w-xl w-[calc(100%-2rem)]">
                <DialogTitle className="font-heading text-xl text-right pl-6">تفاصيل الحجز</DialogTitle>
                <DialogDescription className="text-reservation-muted text-right">حجز توضيحي فقط — لا يوجد دفع فعلي.</DialogDescription>
                {selected && <><img src={selected.image} alt={selected.title} className="w-full h-48 object-cover rounded-md" /><h3 className="font-heading font-bold text-lg">{selected.title}</h3><p className="text-reservation-muted text-sm">{selected.location}</p>
                    <dl className="space-y-3 text-sm">{[["رقم الحجز", selected.id], ["حالة الحجز", selected.status], ["تاريخ الحجز", dateLabel(selected.createdAt)], ["طريقة الدفع", selected.method], ["قيمة العقار", money(selected.price)], ["العربون", money(selected.deposit)], ["الإجمالي شامل الرسوم", money(selected.total)]].map(([label, value]) => <div key={label} className="flex justify-between gap-4 border-b border-reservation-border/40 pb-3"><dt className="text-reservation-muted">{label}</dt><dd className="text-left">{value}</dd></div>)}</dl>
                    <div className="flex flex-wrap gap-3 mt-2"><Button asChild
                    ><Link to={`/app/properties/${selected.propertyId}`}>عرض العقار <ArrowUpLeft /></Link></Button><Button asChild variant="luxuryOutline"><Link to="/app/contact">تواصل بشأن الحجز</Link></Button></div>
                </>}
            </DialogContent>
        </Dialog> */}
    </>);
}