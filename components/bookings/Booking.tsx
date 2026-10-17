import { Reservation } from '@/types'
import { CheckCircle2, Clock3, MapPin, XIcon } from 'lucide-react';
import { cookies } from 'next/headers';
import Image from 'next/image'
import Link from 'next/link'
import CancelReservationButton from './CancelReservationButton';
import axios from 'axios';
import DeleteReservationButton from './DeleteReservationButton';
const tones: Record<Reservation["reservationStatus"], string> = {
    "confirmed": "text-success bg-success/10 border-success/25",
    "pending": "text-warning bg-warning/10 border-warning/25",
    "cancelled": "text-info bg-info/10 border-info/25",
};
const Booking = async ({
    reservation
}: {
    reservation: Reservation
}) => {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value as string;

    return (
        <article key={reservation._id}
            className="grid relative text-white md:grid-cols-[220px_1fr] overflow-hidden rounded-lg bg-reservation-surface border border-reservation-border/60">
            <div
                className="block">
                <Image src={reservation.property.property_photos[0].url}
                    alt={reservation.property.property_name}
                    className="w-full h-52 md:h-full object-contain"
                    width={400}
                    height={400}
                />
            </div>
            <div className="p-5 relative md:p-6 min-w-0">
                <div className="flex flex-wrap justify-between items-center gap-3 mb-4">

                    <span className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 
                        rounded-full border ${tones[reservation.reservationStatus]}`}>
                        {reservation.reservationStatus === "confirmed" ?
                            <CheckCircle2 className="size-3.5" /> : <Clock3 className="size-3.5" />}
                        {reservation.reservationStatus === "confirmed" ? "مؤكد" : reservation.reservationStatus === "pending" ? "قيد الانتظار" : "ملغى"}</span></div>
                <h3 className="text-lg font-heading font-bold mb-2">
                    <Link href={`/app/properties/${reservation.property._id}`}>
                        {reservation.property.property_name}</Link></h3>
                <p className="text-sm text-reservation-muted flex items-center gap-1.5">
                    <MapPin className="size-3.5 shrink-0" />
                    {reservation.property.property_location}</p>
                <div className="grid sm:grid-cols-3 gap-4 my-5 text-sm">
                    <div><p className="text-reservation-muted text-xs mb-1">تاريخ الحجز</p>
                        {new Date(reservation.completedAt as string).toLocaleString("ar-Eg", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                            hour: "numeric",
                            minute: "numeric",
                            hour12: true
                        })}</div>
                    <div><p className="text-reservation-muted text-xs mb-1">قيمة العقار</p>
                        {reservation.property.property_price.toLocaleString("en-US", { minimumFractionDigits: 0 })} </div>
                    <div>
                        <p className="text-reservation-muted text-xs mb-1">عربون الحجز</p>
                        <span className="text-reservation-gold font-semibold">{
                            reservation.depositAmount.toLocaleString("en-US",
                                { minimumFractionDigits: 0 })}</span>
                    </div>
                </div>
                {reservation.reservationStatus === "confirmed" &&
                    <CancelReservationButton
                        reservationId={reservation._id}
                        token={token}
                    />
                }
                {/* <div className="flex flex-wrap items-center justify-between gap-3 border-t border-reservation-border/50 pt-4"> */}
                {/* <span className="text-xs text-reservation-muted flex items-center gap-2"> */}
                {/* <CreditCard className="size-4" />{reservation.paymentMethod}</span><Button variant="luxuryOutline" onClick={() => setSelected(reservation)}>تفاصيل الحجز <ArrowLeft /></Button></div> */}
            </div>
            <DeleteReservationButton
                reservationId=
                {reservation._id}
                token={token} />
        </article>
    )
}

export default Booking