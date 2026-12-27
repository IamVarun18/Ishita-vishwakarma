import Link from 'next/link'
import { photo, photoSrcSet, photos } from '@/data/site'

const Homepage = () => (
  <section className='on-dark relative h-[100svh] min-h-[380px] bg-black text-white overflow-hidden'>
    <img
      src={photo(photos.hero, 1920)}
      srcSet={photoSrcSet(photos.hero, [960, 1440, 1920, 2560])}
      sizes='(orientation: portrait) 150vh, 100vw'
      alt='Ishita Vishwakarma singing on stage'
      fetchPriority='high'
      className='absolute inset-0 w-full h-full object-cover object-[69%_center] lg:object-center'
    />
    <div className='absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20 lg:bg-gradient-to-r lg:from-black/90 lg:via-black/40 lg:to-transparent' />
    <div className='relative h-full flex flex-col justify-end lg:justify-center px-5 md:px-10 lg:px-12 pb-10 lg:pb-0 lg:pt-[72px]'>
      <h1 className='font-semibold tracking-tight leading-[1.05] text-[clamp(2.25rem,13vw,3.5rem)] md:text-[min(5rem,14vh)] lg:text-[clamp(4rem,6.5vw,6.5rem)]'>Ishita<br /><span className='font-light'>Vishwakarma</span></h1>
      <p className='mt-4 md:text-lg lg:text-xl text-white/80 max-w-xl md:max-lg:max-w-none'>
        Winner of <strong className='font-semibold text-white'>Sa Re Ga Ma Pa</strong> and 1st Runner Up on <strong className='font-semibold text-white'>India&apos;s Got Talent</strong>
      </p>
      <div className='mt-6 lg:mt-8 flex flex-wrap gap-3'>
        <Link href='/music' className='button button-primary'>Listen Now</Link>
        <Link href='/contact' className='button button-light'>Get in Touch</Link>
      </div>
    </div>
  </section>
)

export default Homepage
