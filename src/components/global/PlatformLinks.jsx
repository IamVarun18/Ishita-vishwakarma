import { FaSpotify, FaYoutube } from 'react-icons/fa'
import { SiApplemusic } from 'react-icons/si'

const platforms = [
  { key: 'spotify', label: 'Spotify', Icon: FaSpotify, color: 'text-[#1DB954]' },
  { key: 'apple', label: 'Apple Music', Icon: SiApplemusic, color: 'text-[#FA243C]' },
  { key: 'youtube', label: 'YouTube', Icon: FaYoutube, color: 'text-[#FF0000]' },
]

const PlatformLinks = ({ song }) => (
  <div className='flex items-center shrink-0'>
    {platforms.filter(({ key }) => song[key]).map(({ key, label, Icon, color }) => (
      <a key={key} href={song[key]} target='_blank' rel='noopener noreferrer' aria-label={`${song.title} on ${label}`} className={`p-2.5 hover:scale-110 transition-transform ${color}`}>
        <Icon className='w-6 h-6' />
      </a>
    ))}
  </div>
)

export default PlatformLinks
