import React from 'react'
import Slider from './Slider'
import FadeIn from '@/components/global/FadeIn'

const Aboutfront = () => {
  return (
    <div className='min-h-screen bg-pink flex flex-col lg:flex-row items-center justify-center px-8 lg:px-16 gap-10 lg:gap-16 pt-24 pb-16 lg:pt-16 lg:pb-16'>

      {/* Image Slider — top on mobile, right on desktop */}
      <FadeIn
        delay={200}
        className='w-full lg:w-[35%] h-72 lg:h-[75vh] shadow-2xl rounded-2xl overflow-hidden shrink-0 order-first lg:order-last'
      >
        <Slider />
      </FadeIn>

      {/* Text */}
      <FadeIn className='flex flex-col gap-6 lg:flex-1 order-last lg:order-first'>
        <h1 className='font-light text-red text-5xl lg:text-9xl leading-tight'>
          About Me
        </h1>
        <p className='text-base lg:text-xl leading-relaxed'>
          Welcome to my world, where melodies connect hearts! I&apos;m Ishita
          Vishwakarma, winner of Zee TV&apos;s Sa Re Ga Ma Pa 2019, fondly called
          &apos;Chhoti Lata Ji.&apos; From global stages to legendary collaborations,
          music is my passion and journey.
        </p>
        <p className='text-base lg:text-xl leading-relaxed'>
          I&apos;ve worked with Arijit Singh on Pyar Hai Toh Hai (2023), become
          Lado Abhiyan&apos;s Brand Ambassador, and received the DHRUV Tara Award.
          Music isn&apos;t just art — it&apos;s my way of touching souls and sharing
          emotions across borders.
        </p>
      </FadeIn>

    </div>
  )
}

export default Aboutfront
