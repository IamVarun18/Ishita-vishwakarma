import React from 'react'
import FadeIn from '@/components/global/FadeIn'
import { pressItems } from '@/data/press'

const Press = () => (
  <section className='section bg-lightpink !pt-28 lg:!pt-36'>
    <div className='wrap'>
      <FadeIn>
        <p className='eyebrow'>In the news</p>
        <h1 className='heading mt-3 mb-10 lg:!text-8xl'>Press</h1>
      </FadeIn>
      <div className='grid md:grid-cols-2 gap-6'>
        {pressItems.map((item, i) => (
          <FadeIn key={item.link} delay={(i % 2) * 100} className='h-full'>
            <a href={item.link} target='_blank' rel='noopener noreferrer' className='panel group h-full p-7 lg:p-10 flex flex-col'>
              <span className='eyebrow'>{item.pub}</span>
              <h2 className='font-serif font-semibold text-2xl lg:text-3xl leading-snug mt-4 lining-nums'>{item.headline}</h2>
              <p className='mt-3 text-brown/70'>{item.detail}</p>
              <span className='mt-auto pt-8 font-medium text-red group-hover:underline underline-offset-4'>Read article</span>
            </a>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
)

export default Press
