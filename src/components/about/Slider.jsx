import React, { useState, useEffect } from 'react'
import { Swiper as SwiperReact, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import { photo, photoSrcSet } from '@/data/site'

const images = [
  { path: 'be9d0eee-e073-45e4-a280-b142b098bb4c.JPG', alt: 'Ishita Vishwakarma performing' },
  { path: 'cle/8c5c885d-181c-4660-9a69-36662db0fd01.JPG', alt: 'Ishita Vishwakarma on stage' },
  { path: 'cle/f9443b24-ebf1-48dc-9f04-2495489a9a81.JPG', alt: 'Ishita Vishwakarma' },
  { path: 'IMG_0576.JPG', alt: 'Ishita Vishwakarma portrait' },
  { path: 'cle/b40c39b7-132d-4c5b-a917-534d43bf1f6f.JPG', alt: 'Ishita Vishwakarma at event' },
]

const Slider = () => {
  const [showHint, setShowHint] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 3500)
    return () => clearTimeout(timer)
  }, [])
  return (
    <div className='relative w-full h-full'>
      <SwiperReact direction='horizontal' slidesPerView={1} spaceBetween={0} navigation={true} pagination={{ clickable: true }} autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }} loop={true} modules={[Navigation, Pagination, Autoplay]} className='customSwiper w-full h-full'>
        {images.map((image, i) => (
          <SwiperSlide key={image.path} className='w-full h-full'>
            <img src={photo(image.path, 800)} srcSet={photoSrcSet(image.path)} sizes='(min-width: 768px) 60vw, 150vw' alt={image.alt} loading={i === 0 ? 'eager' : 'lazy'} className='w-full h-full object-cover object-[center_20%] block' />
          </SwiperSlide>
        ))}
      </SwiperReact>
      {showHint && (
        <div className='swipe-hint absolute inset-0 z-20 flex items-end justify-center pb-12 pointer-events-none'>
          <div className='bg-black/50 text-white text-sm px-4 py-2 rounded-full flex items-center gap-2 tracking-wide'>
            <span>←</span><span>Swipe to explore</span><span>→</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Slider
