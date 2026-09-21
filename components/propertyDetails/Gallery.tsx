'use client'
import { useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import type { Swiper as SwiperType } from 'swiper'
import { Navigation } from 'swiper/modules'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { PropertyPhoto } from '@/types'

import 'swiper/css'
import 'swiper/css/navigation'

const Gallery = ({ photos }: { photos: PropertyPhoto[] }) => {
    const swiperRef = useRef<SwiperType | null>(null)

    const [activeIndex, setActiveIndex] = useState(0)

    if (!photos?.length) return null

    return (
        <div className="w-full">
            <div className="relative">
                <Swiper
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper
                    }}
                    modules={[Navigation]}
                    navigation={{
                        nextEl: '.gallery-next',
                        prevEl: '.gallery-prev',
                    }}
                    slidesPerView={1}
                    spaceBetween={10}
                    onSlideChange={(swiper) => {
                        setActiveIndex(swiper.activeIndex)
                    }}
                    className="h-[450px] w-full"
                >
                    {photos.map((photo) => (
                        <SwiperSlide key={photo.public_id}>
                            <img
                                src={photo.url}
                                alt={photo.public_id}
                                className="h-full w-full rounded-xl object-cover"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>

                <button
                    type="button"
                    className="
                        gallery-prev
                        absolute left-4 top-[45%] z-10
                        flex h-10 w-10
                        -translate-y-1/2
                        cursor-pointer
                        items-center justify-center
                        rounded-full
                        bg-white/90
                        shadow-md
                        transition
                        hover:bg-white
                    "
                >
                    <ChevronLeft size={22} />
                </button>

                <button
                    type="button"
                    className="
                        gallery-next
                        absolute right-4 top-[45%] z-10
                        flex h-10 w-10
                        -translate-y-1/2
                        cursor-pointer
                        items-center justify-center
                        rounded-full
                        bg-white/90
                        shadow-md
                        transition
                        hover:bg-white
                    "
                >
                    <ChevronRight size={22} />
                </button>
            </div>
            <div className="mt-4 flex gap-3 overflow-x-auto">
                {photos.map((photo, index) => (
                    <button
                        key={photo.public_id}
                        type="button"
                        onClick={() => {
                            swiperRef.current?.slideTo(index)
                        }}
                        className={`
                                h- 20 w- 24
                                shrink-0
                                overflow-hidden
                                rounded-lg
                                border-2
                                transition
                                ${activeIndex === index
                                ? 'border-primary'
                                : 'border-transparent'
                            }
                                `}
                    >
                        <img
                            src={photo.url}
                            alt={photo.public_id}
                            className="h-full w-full cursor-pointer object-cover"
                        />
                    </button>
                ))}
            </div>

            <div className="mt-4 flex min-h-10 w-full items-center justify-center gap-3 bg-red-500">
                {photos.map((photo, index) => (
                    <button key={photo.public_id}
                        onClick={() => swiperRef.current?.slideTo(index)}
                        className={`cursor-pointer p-0 border-none h-4 rounded-full ${activeIndex === index ? 'w-10 bg-black' : 'w-4 bg-white'
                            }`}
                    />
                ))}
            </div>

        </div>
    )
}

export default Gallery

