import React from 'react'
import Link from 'next/link'
import FadeIn from '@/components/global/FadeIn'
import { photo, photoSrcSet, photos } from '@/data/site'

const stats = [
  { value: '42+', label: 'Songs Released' },
  { value: '35+', label: 'Awards Earned' },
  { value: '6+', label: 'Reality Shows' },
]

const Musiclib = () => (
  <section className='on-dark section relative bg-brown text-white overflow-hidden'>
    <img src={photo(photos.stage, 1200)} srcSet={photoSrcSet(photos.stage)} sizes='100vw' alt='' loading='lazy' className='absolute inset-0 w-full h-full object-cover object-[center_30%] opacity-30' />
    <div className='absolute inset-0 bg-gradient-to-r from-darkred/80 to-brown/80' />
    <div className='wrap relative text-center'>
      <dl className='grid grid-cols-3 gap-4 lg:divide-x divide-white/20'>
        {stats.map((stat, i) => (
          <FadeIn key={stat.label} delay={i * 120} className='flex flex-col-reverse justify-end'>
            <dt className='mt-2 text-[13px] leading-snug sm:text-base lg:text-xl text-white/80'>{stat.label}</dt>
            <dd className='font-serif lining-nums font-semibold text-4xl sm:text-6xl lg:text-8xl'>{stat.value}</dd>
          </FadeIn>
        ))}
      </dl>
      <Link href='/music' className='button button-light mt-12'>Open Music Library</Link>
    </div>
  </section>
)

export default Musiclib
