import React, { useState } from 'react'
import VideoCard from '@/components/global/VideoCard'
import { previewSongs } from '@/data/songs'

const AudioPreview = () => {
  // One song at a time: starting another one stops the first.
  const [playingId, setPlayingId] = useState(null)

  return (
    <section className='section bg-lightpink'>
      <div className='wrap'>
        <p className='eyebrow'>Listen here</p>
        <h2 className='heading mt-3 mb-6 md:mb-10'>Audio Preview</h2>
        <div className='grid sm:grid-cols-2 gap-4 md:gap-6 lg:gap-8'>
          {previewSongs.map(song => (
            <div key={song.youtubeId} className='panel p-3 pb-4 lg:p-4 lg:pb-5'>
              <VideoCard song={song} isPlaying={playingId === song.youtubeId} onPlay={() => setPlayingId(song.youtubeId)} sizes='(min-width: 1152px) 530px, (min-width: 640px) 45vw, 50vw' />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AudioPreview
