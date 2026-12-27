import React from 'react'
import { FaPlay } from 'react-icons/fa'
import FadeIn from '@/components/global/FadeIn'
import { trendingSongs } from '@/data/songs'

const MusicMain = () => (
  <section className='section bg-lightpink !pt-28 lg:!pt-36'>
    <div className='wrap'>
      <FadeIn>
        <p className='eyebrow'>Music</p>
        <h1 className='heading mt-3 mb-10'>Trending Now</h1>
      </FadeIn>
      <div className='grid lg:grid-cols-4 grid-cols-2 gap-3 md:gap-5 lg:gap-6'>
        {trendingSongs.map((song, i) => (
          <FadeIn key={song.youtubeId} delay={(i % 4) * 60} className='h-full'>
            <a href={song.youtube} target='_blank' rel='noopener noreferrer' className='panel group block h-full overflow-hidden'>
              <div className='relative overflow-hidden'>
                <img src={`https://img.youtube.com/vi/${song.youtubeId}/mqdefault.jpg`} alt='' className='w-full object-cover aspect-video group-hover:scale-105 transition-transform duration-300' />
                <div className='absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center'>
                  <span className='w-12 h-12 bg-red text-white rounded-full flex items-center justify-center'><FaPlay className='ml-1' /></span>
                </div>
              </div>
              <div className='p-3 md:p-4'>
                <h2 className='text-sm lg:text-base font-semibold line-clamp-3 leading-snug'>{song.title}</h2>
                <p className='text-[13px] leading-snug lg:text-sm text-brown/70 mt-1'>{song.artist}</p>
              </div>
            </a>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
)

export default MusicMain
