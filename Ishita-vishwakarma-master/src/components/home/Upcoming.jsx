import React from 'react'
import FadeIn from '@/components/global/FadeIn'

const recentSongs = [
  {
    title: 'Dil Mein Mere',
    artist: 'Ishita Vishwakarma',
    releaseDate: '24 Jan 2025',
    platforms: {
      spotify: 'https://open.spotify.com/artist/2oaus66w5EZnNJo22QGq8Z',
      appleMusic: 'https://music.apple.com/in/artist/ishita-vishwakarma/1183285979',
      youtube: 'https://www.youtube.com/watch?v=9uenIIz4De8'
    }
  },
  {
    title: 'Ishq Ho Gaya Hain Tumse',
    artist: 'Ishita Vishwakarma',
    releaseDate: '13 Dec 2024',
    platforms: {
      spotify: 'https://open.spotify.com/artist/2oaus66w5EZnNJo22QGq8Z',
      appleMusic: 'https://music.apple.com/in/artist/ishita-vishwakarma/1183285979',
      youtube: 'https://www.youtube.com/watch?v=J2Po4A4tO1U'
    }
  },
  {
    title: 'Agle Janam Bhi Mujhko',
    artist: 'Anu Malik x Ishita Vishwakarma',
    releaseDate: '27 Nov 2024',
    platforms: {
      spotify: 'https://open.spotify.com/track/1Eu2U1MKeKtoh8PHt5JXGS',
      appleMusic: 'https://www.apple.com/in/search/ishita-vishwakarma?src=globalnav',
      youtube: 'https://www.youtube.com/watch?v=fB0IIlVc6Ms'
    }
  }
]

const Upcoming = () => {
  return (
    <div className='min-h-screen bg-pink flex relative justify-center items-center py-20'>
      <div className='flex flex-col gap-y-10 justify-center items-center w-full px-6'>
        <FadeIn>
          <h1 className='text-center leading-normal lg:text-8xl text-4xl font-light'>
            Recent &amp; Upcoming <br /> Releases
          </h1>
        </FadeIn>

        <div className='flex flex-col gap-4 w-full max-w-2xl'>
          {recentSongs.map((song, i) => (
            <FadeIn key={song.title} delay={i * 100}>
              <div className='bg-white p-4 rounded-lg shadow-lg flex justify-between items-center'>
                <div>
                  <h2 className='text-xl font-medium'>{song.title}</h2>
                  <p className='text-gray-500 text-sm'>{song.artist}</p>
                  <p className='text-gray-400 text-xs mt-1'>Released {song.releaseDate}</p>
                </div>
                <div className='flex gap-x-1 items-center shrink-0 ml-2'>
                  <a href={song.platforms.spotify} target='_blank' rel='noopener noreferrer' className='p-2'>
                    <img src='/ICONS/Icons/1x/spotify.png' alt='Spotify' className='w-6 h-6' />
                  </a>
                  <a href={song.platforms.appleMusic} target='_blank' rel='noopener noreferrer' className='p-2'>
                    <img src='/ICONS/Icons/1x/imusic.png' alt='Apple Music' className='w-6 h-6' />
                  </a>
                  <a href={song.platforms.youtube} target='_blank' rel='noopener noreferrer' className='p-2'>
                    <img src='/ICONS/Icons/1x/ytcolor.png' alt='YouTube' className='w-8 h-6 object-contain' />
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Upcoming
