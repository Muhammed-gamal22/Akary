
"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
export default function CancelReservationButton({
    reservationId,
    token,
}: {
    reservationId: string;
    token: string;
}) {
    const router = useRouter()
    const { mutate: cancelReservation, isPending } = useMutation({
        mutationKey: ["cancel-reservation", reservationId],
        mutationFn: async () => {
            await axios.patch(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/bookings/cancel/${reservationId}`,
                {},
                {
                    headers: {
                        "Authorization": `Bearer ${token}`,
                    }
                }
            );
            router.refresh()
        },
        onError: (error) => {
            if (axios.isAxiosError(error)) {
                toast.error(error.response?.data.message || error.message);
            }
        },
        onSuccess: () => {
            toast.success("تم إلغاء الحجز بنجاح");
        },
    })

    return (
        <button
            type="button"
            onClick={() => cancelReservation()}
            disabled={isPending}
            className="absolute border p-2 rounded-full cursor-pointer
        border-red-500 text-red-500 top-4 left-4
        disabled:opacity-50"
        >
            {isPending ? "جاري الإلغاء..." : "إلغاء الحجز"}
        </button>
    );
}
