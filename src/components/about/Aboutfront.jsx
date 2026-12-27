import React from 'react'
import Slider from './Slider'
import FadeIn from '@/components/global/FadeIn'

const Aboutfront = () => (
  <section className='section bg-lightpink !pt-28 lg:!pt-36'>
    <div className='wrap grid md:grid-cols-[1.3fr_1fr] lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-20 items-center'>
      <FadeIn>
        <h1 className='heading lg:!text-8xl'>About Me</h1>
        <p className='mt-6 lg:text-xl leading-relaxed'>Namaste! I’m Ishita Vishwakarma, an Indian singer, playback artist and live performer.</p>
        <div className='mt-4 space-y-4 leading-relaxed text-brown/70 lg:text-lg'>
          <p>My musical journey has been filled with beautiful milestones, beginning with winning Zee TV’s Sa Re Ga Ma Pa 2019 and becoming the 1st Runner-Up of Sony TV’s India’s Got Talent 2022.</p>
          <p>Affectionately known as “Chhoti Lata Ji,” I feel blessed to celebrate the timeless legacy of Lata Mangeshkar Ji through my performances across India and internationally.</p>
          <p>I made my Bollywood playback debut alongside Arijit Singh in Pyaar Hai Toh Hai (2023). I have also been honoured as the Brand Ambassador of Lado Abhiyan, Government of Madhya Pradesh, and recognised as one of the 30 DHRUV Tara of India.</p>
          <p>From Bollywood melodies and evergreen classics to devotional music, my biggest passion is connecting with people through songs.</p>
          <p>Thank you for listening, loving and making my music a part of your lives.</p>
        </div>
        <p className='mt-6 lg:text-lg'>With love,<br /><span className='font-serif font-semibold text-xl lg:text-2xl'>Ishita Vishwakarma</span> ❤️🙏🏻</p>
      </FadeIn>
      <FadeIn delay={150} className='order-first md:order-last min-w-0 h-[420px] sm:h-[480px] md:h-[520px] lg:h-[600px] shadow-xl rounded-3xl overflow-hidden'>
        <Slider />
      </FadeIn>
    </div>
  </section>
)

export default Aboutfront
