import React, { useState } from 'react'
import { FaMusic } from 'react-icons/fa'
import PlatformLinks from '@/components/global/PlatformLinks'
import { categories, songs } from '@/data/songs'

const AllMusic = () => {
  const [filter, setFilter] = useState(categories[0])
  const filteredSongs = filter === categories[0] ? songs : songs.filter(song => song.category === filter)

  return (
    <section className='section bg-white'>
      <div className='wrap'>
        <h2 className='heading'>All Music</h2>
        <div className='flex flex-wrap gap-2 lg:gap-3 mt-6 mb-8'>
          {categories.map(category => (
            <button
              key={category}
              aria-pressed={filter === category}
              className={`min-h-[44px] px-5 rounded-full border border-red text-sm lg:text-base font-medium transition-colors ${filter === category ? 'bg-red text-white' : 'text-red hover:bg-lightpink'}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <ul className='divide-y divide-pink border-y border-pink'>
          {filteredSongs.map(song => (
            <li key={song.title} className='py-3 lg:px-3 flex items-start sm:items-center gap-4 lg:gap-6 hover:bg-lightpink transition-colors'>
              {song.youtubeId ? (
                <img src={`https://img.youtube.com/vi/${song.youtubeId}/mqdefault.jpg`} alt='' loading='lazy' className='w-20 h-20 sm:w-24 sm:h-14 object-cover rounded-lg shrink-0' />
              ) : (
                <span className='w-20 h-20 sm:w-24 sm:h-14 rounded-lg shrink-0 bg-pink text-red flex items-center justify-center'><FaMusic /></span>
              )}
              <div className='flex-1 min-w-0 sm:flex sm:items-center sm:justify-between sm:gap-4'>
                <div className='min-w-0'>
                  <h3 className='font-semibold text-base lg:text-lg leading-snug'>{song.title}</h3>
                  <p className='text-sm text-brown/70'>{song.artist}</p>
                </div>
                <div className='-ml-2.5 sm:ml-0 lg:hidden'><PlatformLinks song={song} /></div>
              </div>
              <span className='hidden lg:block w-28 text-sm text-brown/70'>{song.date}</span>
              <span className='hidden lg:block w-12 text-sm text-brown/70 text-right'>{song.duration}</span>
              <div className='hidden lg:flex w-36 justify-end'><PlatformLinks song={song} /></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default AllMusic
