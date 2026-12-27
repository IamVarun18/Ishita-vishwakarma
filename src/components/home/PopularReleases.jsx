import React from 'react'
import Link from 'next/link'
import FadeIn from '@/components/global/FadeIn'
import PlatformLinks from '@/components/global/PlatformLinks'
import Thumbnail from '@/components/global/Thumbnail'
import { popularSongs } from '@/data/songs'

const PopularReleases = () => (
  <section className='section bg-lightpink'>
    <div className='wrap'>
      <FadeIn className='flex flex-wrap items-end justify-between gap-4 mb-10'>
        <div>
          <p className='eyebrow'>Listen now</p>
          <h2 className='heading mt-3'>Popular Releases</h2>
        </div>
        <Link href='/music' className='text-link'>See all music</Link>
      </FadeIn>
      <div className='grid md:grid-cols-2 gap-6 lg:gap-8'>
        {popularSongs.map((song, i) => (
          <FadeIn key={song.title} delay={i * 100} className='h-full'>
            <article className='panel overflow-hidden h-full flex flex-col'>
              <a href={song.youtube} target='_blank' rel='noopener noreferrer' aria-label={`Watch ${song.title}`} className='block overflow-hidden'>
                <Thumbnail id={song.youtubeId} sizes='(min-width: 1152px) 560px, (min-width: 768px) 45vw, 50vw' className='hover:scale-105 transition-transform duration-500' />
              </a>
              <div className='p-5 flex flex-col flex-1'>
                <h3 className='text-lg font-semibold'>{song.title}</h3>
                <p className='text-sm text-brown/70'>{song.artist}</p>
                <div className='flex items-center justify-between mt-auto pt-4'>
                  <p className='text-sm text-brown/60'>{song.date}</p>
                  <PlatformLinks song={song} />
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
)

export default PopularReleases
