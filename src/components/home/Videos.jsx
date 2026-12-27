import { useState } from 'react'
import FadeIn from '@/components/global/FadeIn'
import VideoCard from '@/components/global/VideoCard'
import { featuredVideos } from '@/data/songs'

const Videos = () => {
  // One video at a time: starting another one stops the first.
  const [playingId, setPlayingId] = useState(null)

  return (
    <section className='section bg-white'>
      <div className='wrap'>
        <FadeIn>
          <p className='eyebrow'>Watch</p>
          <h2 className='heading mt-3 mb-10'>Featured Videos</h2>
        </FadeIn>
        <div className='grid sm:grid-cols-3 gap-8 sm:gap-5 lg:gap-8'>
          {featuredVideos.map((song, i) => (
            <FadeIn key={song.youtubeId} delay={i * 100}>
              <VideoCard song={song} isPlaying={playingId === song.youtubeId} onPlay={() => setPlayingId(song.youtubeId)} sizes='(min-width: 640px) 33vw, 50vw' />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Videos
