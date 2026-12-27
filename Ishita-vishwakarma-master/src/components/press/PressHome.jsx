import React from 'react'
import Link from 'next/link'
import FadeIn from '@/components/global/FadeIn'

const pressItems = [
  {
    pub: 'Times of India',
    headline: "Badshah Weeps as Contestant Sings Lata's Classic",
    link: 'https://timesofindia.indiatimes.com/tv/news/hindi/badshah-weeps-after-indias-got-talent-contestant-sings-lata-mangeshkars-tu-jahaan-jaahan-chalega-beautifully-shilpa-shetty-hugs-her-on-stage/articleshow/88867747.cms'
  },
  {
    pub: 'Times of India',
    headline: 'Singing for Shah Rukh Khan Was a Dream Come True',
    link: 'https://timesofindia.indiatimes.com/videos/tv/hindi/sa-re-ga-ma-pa-winner-ishita-vishwakarma-singing-in-front-of-shah-rukh-khan-was-a-dream-come-true-moment/videoshow/67712363.cms'
  },
  {
    pub: 'India Today',
    headline: 'Sa Re Ga Ma Pa winner: Who is Ishita Vishwakarma?',
    link: 'https://www.indiatoday.in/television/reality-tv/story/sa-re-ga-ma-pa-winner-who-is-ishita-vishwakarma-lesser-known-facts-unseen-pics-and-videos-1440752-2019-01-28'
  }
]

const PressHome = () => {
  return (
    <div className='min-h-screen bg-pink flex flex-col lg:flex-row lg:justify-center items-center justify-end py-16 lg:py-0'>
      <FadeIn className='lg:h-[75%] lg:w-[45%] w-[95%] flex flex-col gap-10 lg:justify-center px-8 py-10'>
        <h1 className='lg:text-9xl text-7xl font-semibold text-red leading-none'>
          Press &<br />Release
        </h1>
        <Link href='/press'>
          <span className='text-3xl text-red underline cursor-pointer'>Explore →</span>
        </Link>
      </FadeIn>

      <FadeIn delay={150} className='lg:h-[75%] h-auto lg:w-[45%] w-[95%] flex flex-col gap-4 justify-center py-8 px-4'>
        {pressItems.map((item, i) => (
          <a
            key={i}
            href={item.link}
            target='_blank'
            rel='noopener noreferrer'
            className='group bg-white hover:bg-red transition-colors duration-300 p-5 shadow-md flex flex-col gap-2'
          >
            <span className='text-xs font-semibold uppercase tracking-widest text-gray-400 group-hover:text-red-200 transition-colors'>
              {item.pub}
            </span>
            <p className='text-base font-medium leading-snug group-hover:text-white transition-colors'>
              {item.headline}
            </p>
          </a>
        ))}
      </FadeIn>
    </div>
  )
}

export default PressHome
