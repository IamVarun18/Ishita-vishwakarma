import { FaPlay } from 'react-icons/fa'
import Thumbnail from '@/components/global/Thumbnail'

// Shows a song's cover and plays it in the same spot. YouTube only loads after a tap, which keeps the page fast.
const VideoCard = ({ song, isPlaying, onPlay, sizes }) => (
  <div>
    <div className='relative aspect-video rounded-2xl overflow-hidden bg-black shadow-md'>
      {isPlaying ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${song.youtubeId}?autoplay=1&playsinline=1&rel=0`} title={song.title} allow='autoplay; encrypted-media; picture-in-picture; fullscreen' allowFullScreen className='absolute inset-0 w-full h-full' />
      ) : (
        <button onClick={onPlay} aria-label={`Play ${song.title}`} className='group absolute inset-0 w-full h-full'>
          <Thumbnail id={song.youtubeId} sizes={sizes} className='h-full group-hover:scale-105 transition-transform duration-500' />
          <span className='absolute inset-0 flex items-center justify-center bg-black/20'>
            <span className='w-14 h-14 rounded-full bg-red text-white flex items-center justify-center shadow-lg'><FaPlay className='ml-1' /></span>
          </span>
        </button>
      )}
    </div>
    <h3 className='mt-3 font-semibold leading-snug text-base lg:text-lg'>{song.title}</h3>
    <p className='text-sm text-brown/70'>{song.artist}</p>
  </div>
)

export default VideoCard
