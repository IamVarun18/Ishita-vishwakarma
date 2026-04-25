import React from 'react'
import Image from 'next/image'
import FadeIn from '@/components/global/FadeIn'

const Winner = () => {
  return (
    <div className='bg-white py-16 lg:py-24 px-8 lg:px-20'>
      <div className='max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-20'>

        {/* Trophy + Year */}
        <FadeIn className='flex flex-col items-center gap-2 shrink-0'>
          <Image
            className='w-36 lg:w-64 h-auto object-contain'
            src='/home/sare.png'
            alt='Sa Re Ga Ma Pa 2019 trophy'
            width={500}
            height={500}
            priority
          />
          <span className='text-5xl lg:text-7xl font-bold text-red'>2019</span>
        </FadeIn>

        {/* Text */}
        <FadeIn delay={150} className='flex flex-col gap-4'>
          <p className='text-xs lg:text-sm font-semibold uppercase tracking-widest text-gray-400'>
            Zee TV · Sa Re Ga Ma Pa
          </p>
          <h2 className='text-red text-4xl lg:text-7xl font-semibold leading-tight'>
            Winner
          </h2>
          <p className='text-sm lg:text-lg leading-relaxed text-gray-600'>
            A remarkable milestone — being crowned the winner of Zee TV&apos;s
            Sa Re Ga Ma Pa 2019. This prestigious victory stands as a testament
            to passion, dedication, and the support of everyone who believed in
            the magic of music.
          </p>
          <p className='text-sm lg:text-lg leading-relaxed text-gray-600'>
            The platform provided unforgettable opportunities to showcase talent
            on a national stage, touching hearts and inspiring aspiring musicians
            across the country, paving the way for international recognition and
            collaborations with industry legends.
          </p>
        </FadeIn>

      </div>
    </div>
  )
}

export default Winner
