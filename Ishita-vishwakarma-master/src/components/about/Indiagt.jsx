import React from 'react'
import Image from 'next/image'
import FadeIn from '@/components/global/FadeIn'

const Indiagt = () => {
  return (
    <div className='bg-pink py-16 lg:py-24 px-8 lg:px-20'>
      <div className='max-w-5xl mx-auto flex flex-col lg:flex-row-reverse items-center gap-10 lg:gap-20'>

        {/* Logo */}
        <FadeIn className='flex flex-col items-center gap-2 shrink-0'>
          <Image
            className='w-40 lg:w-64 h-auto object-contain'
            src='/home/IGT_Logo.png'
            alt="India's Got Talent logo"
            width={500}
            height={500}
            priority
          />
          <span className='text-base lg:text-xl font-semibold text-red text-center'>
            India&apos;s Got Talent
          </span>
        </FadeIn>

        {/* Text */}
        <FadeIn delay={150} className='flex flex-col gap-4'>
          <p className='text-xs lg:text-sm font-semibold uppercase tracking-widest text-gray-500'>
            Sony TV · 2022
          </p>
          <h2 className='text-red text-4xl lg:text-7xl font-semibold leading-tight'>
            1st Runner Up
          </h2>
          <p className='text-sm lg:text-lg leading-relaxed text-gray-600'>
            Securing 1st Runner Up on Sony TV&apos;s India&apos;s Got Talent 2022
            was an incredible moment of pride and fulfillment — reflecting not
            just talent, but the passion to connect with audiences on a grand scale.
          </p>
          <p className='text-sm lg:text-lg leading-relaxed text-gray-600'>
            Performing on one of the country&apos;s most prestigious stages and
            earning accolades from celebrated judges was unforgettable, further
            solidifying a commitment to excellence and the power of music to
            inspire hearts across India.
          </p>
        </FadeIn>

      </div>
    </div>
  )
}

export default Indiagt
