
"use client"
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { Loader2, XIcon } from 'lucide-react'
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';


const DeleteReservationButton = ({ reservationId, token }: { reservationId: string, token: string }) => {
    const router = useRouter();
    const { mutate: handleDelete, isPending } = useMutation({
        mutationFn: async () => {
            const res = await axios.delete
                (`${process.env.NEXT_PUBLIC_API_BASE_URL}/bookings/${reservationId}`, {
                    headers: {
                        "Authorization": `Bearer ${token}`,
                    }
                })
            router.refresh();
            return res.data
        },

        onSuccess: () => {
            toast.success("تم حذف الحجز بنجاح")
        },
        onError: (error) => {
            toast.error("حدث خطأ أثناء حذف الحجز")
        }
    })

    return (
        <button disabled={isPending} onClick={() => handleDelete()} className='absolute cursor-pointer flex justify-center items-center w-10 h-10 rounded-full bg-red-700 top-4 left-4
            text-red-500 hover:text-red-600 hover:bg-red-500
            transition-colors duration-200'>
            {isPending ? <Loader2 className='size-4 text-white animate-spin' /> : <XIcon className="size-4 text-white" />}
        </button>
    )
}

export default DeleteReservationButton