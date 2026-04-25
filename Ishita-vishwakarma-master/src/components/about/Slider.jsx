import React, { useState, useEffect } from 'react'
import { Swiper as SwiperReact, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'

const images = [
  { src: 'https://ik.imagekit.io/zftwymhqf/main%20images/be9d0eee-e073-45e4-a280-b142b098bb4c.JPG?updatedAt=1736441525552', alt: 'Ishita Vishwakarma performing' },
  { src: 'https://ik.imagekit.io/zftwymhqf/main%20images/cle/8c5c885d-181c-4660-9a69-36662db0fd01.JPG?updatedAt=1736442108147', alt: 'Ishita Vishwakarma on stage' },
  { src: 'https://ik.imagekit.io/zftwymhqf/main%20images/cle/f9443b24-ebf1-48dc-9f04-2495489a9a81.JPG?updatedAt=1736442107685', alt: 'Ishita Vishwakarma' },
  { src: 'https://ik.imagekit.io/zftwymhqf/main%20images/IMG_0576.JPG?updatedAt=1736441535051', alt: 'Ishita Vishwakarma portrait' },
  { src: 'https://ik.imagekit.io/zftwymhqf/main%20images/cle/b40c39b7-132d-4c5b-a917-534d43bf1f6f.JPG?updatedAt=1736442107941', alt: 'Ishita Vishwakarma at event' },
]

const Slider = () => {
  const [showHint, setShowHint] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 3500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className='relative w-full h-full'>
      <SwiperReact
        direction='horizontal'
        slidesPerView={1}
        spaceBetween={0}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        loop={true}
        modules={[Navigation, Pagination, Autoplay]}
        className='customSwiper w-full h-full'
      >
        {images.map((image) => (
          <SwiperSlide key={image.src} className='w-full h-full'>
            <img
              src={image.src}
              alt={image.alt}
              className='w-full h-full object-cover block'
            />
          </SwiperSlide>
        ))}
      </SwiperReact>

      {showHint && (
        <div className='swipe-hint absolute inset-0 z-20 flex items-end justify-center pb-12 pointer-events-none'>
          <div className='bg-black/50 text-white text-xs px-4 py-2 rounded-full flex items-center gap-2 tracking-wide'>
            <span>←</span>
            <span>Swipe to explore</span>
            <span>→</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Slider
