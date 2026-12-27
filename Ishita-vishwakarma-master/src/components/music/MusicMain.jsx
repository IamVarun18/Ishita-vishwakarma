import React from 'react'
import FadeIn from '@/components/global/FadeIn'

const musicData = [
  { id: 1, title: 'Ganesh Mantra - Om Gan Ganpataye Namo Namah', artist: 'Ft. Ishita Viswakarma', youtubeId: 'X06Z8IW_jCg' },
  { id: 2, title: 'Prabhu Govardhan Girdhari', artist: 'Ft. Ishita Viswakarma', youtubeId: 'tumbfI7scCU' },
  { id: 3, title: 'Hanuman Chalisa', artist: 'Ft. Ishita Viswakarma', youtubeId: 'Qya5cZBZNRI' },
  { id: 4, title: 'Ab Navyug Ki Gangotri Se ( PragyaGeet )', artist: 'Ft. Ishita Viswakarma', youtubeId: 'xo88d4ZhnSg' },
  { id: 5, title: 'Ram Ke Aane Se | Ayodhya Ram Mandir Anthem', artist: 'Ft. Ishita Vishwakarma', youtubeId: 'AdX19OvxAC0' },
  { id: 6, title: 'Krishna Song | Meera Si Deewani Hogai', artist: 'Ft. Ishita Viswakarma', youtubeId: 'hdxk1D1o6L8' },
  { id: 7, title: 'Aarti Shri DurgaJi', artist: 'Ft. Ishita Viswakarma', youtubeId: 'Nix6Ts746iw' },
  { id: 8, title: 'Radhe Krishna Radhe Krishna Krishna Krishna Radhe Radhe', artist: 'Ft. Ishita Viswakarma', youtubeId: 'exV-aE9OrvU' },
]

const MusicMain = () => {
  return (
    <div className='lg:py-28 py-16 bg-white'>
      <FadeIn>
        <div className='text-center mb-10'>
          <h1 className='font-sans text-4xl font-light'>
            Trending <span className='font-bold'>Music Now</span>
          </h1>
        </div>
      </FadeIn>

      <div className='grid lg:grid-cols-4 grid-cols-2 gap-3 lg:gap-6 px-4 lg:px-20'>
        {musicData.map((item, i) => (
          <FadeIn key={item.id} delay={i * 60}>
            <a
              href={`https://www.youtube.com/watch?v=${item.youtubeId}`}
              target='_blank'
              rel='noopener noreferrer'
              className='group block overflow-hidden rounded-xl shadow hover:shadow-lg transition-shadow duration-300'
            >
              <div className='relative overflow-hidden'>
                <img
                  src={`https://img.youtube.com/vi/${item.youtubeId}/mqdefault.jpg`}
                  alt={item.title}
                  className='w-full object-cover aspect-video group-hover:scale-105 transition-transform duration-300'
                />
                <div className='absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center'>
                  <div className='w-12 h-12 bg-red rounded-full flex items-center justify-center'>
                    <span className='text-white text-xl ml-1'>▶</span>
                  </div>
                </div>
              </div>
              <div className='bg-pink p-3'>
                <h2 className='text-sm font-semibold line-clamp-2 leading-snug'>{item.title}</h2>
                <p className='text-xs text-gray-500 mt-1'>{item.artist}</p>
              </div>
            </a>
          </FadeIn>
        ))}
      </div>
    </div>
  )
}

export default MusicMain
