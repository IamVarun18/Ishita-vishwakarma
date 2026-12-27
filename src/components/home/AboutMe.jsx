import Link from 'next/link'
import FadeIn from '@/components/global/FadeIn'
import { photo, photoSrcSet, photos } from '@/data/site'

const AboutMe = () => (
  <section className='section bg-white'>
    <div className='wrap grid md:grid-cols-[1fr_1.3fr] gap-10 md:gap-12 lg:gap-20 items-center'>
      <FadeIn className='relative'>
        <div className='absolute inset-0 translate-x-3 translate-y-3 lg:translate-x-4 lg:translate-y-4 rounded-3xl bg-pink' />
        <img src={photo(photos.portrait, 800)} srcSet={photoSrcSet(photos.portrait, [600, 900, 1300])} sizes='(min-width: 768px) 60vw, 150vw' alt='Ishita Vishwakarma performing' loading='lazy' className='relative w-full aspect-[4/5] object-cover object-[58%_center] rounded-3xl' />
      </FadeIn>
      <FadeIn delay={150}>
        <h2 className='heading'>About Me</h2>
        <p className='mt-6 lg:text-xl leading-relaxed'>Namaste! I’m Ishita Vishwakarma, an Indian singer, playback artist and live performer.</p>
        <div className='mt-4 space-y-4 leading-relaxed text-brown/70'>
          <p>My musical journey has been filled with beautiful milestones, beginning with winning Zee TV’s Sa Re Ga Ma Pa 2019 and becoming the 1st Runner-Up of Sony TV’s India’s Got Talent 2022.</p>
          <p>Affectionately known as “Chhoti Lata Ji,” I feel blessed to celebrate the timeless legacy of Lata Mangeshkar Ji through my performances across India and internationally.</p>
        </div>
        <Link href='/about' className='text-link mt-4'>Read my story</Link>
      </FadeIn>
    </div>
  </section>
)

export default AboutMe
