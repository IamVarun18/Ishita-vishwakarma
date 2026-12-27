import Link from 'next/link'
import SocialLinks from '@/components/global/SocialLinks'
import { APPLE_ARTIST, navLinks, SPOTIFY_ARTIST, YOUTUBE_CHANNEL } from '@/data/site'

const listen = [
  { label: 'Spotify', href: SPOTIFY_ARTIST },
  { label: 'Apple Music', href: APPLE_ARTIST },
  { label: 'YouTube', href: YOUTUBE_CHANNEL },
]

const Footer = () => (
  <footer className='on-dark bg-brown text-white px-5 md:px-10 lg:px-12 pt-14 pb-8'>
    <div className='wrap grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr] gap-10'>
      <div className='col-span-2 md:col-span-1'>
        <img src='/logo.svg' alt='Ishita Music' width={188} height={100} className='h-14 w-auto' />
        <p className='mt-4 text-white/70 max-w-xs'>Singer and performer. Winner of Sa Re Ga Ma Pa, 1st Runner Up on India&apos;s Got Talent.</p>
        <SocialLinks className='mt-3 -ml-3' />
      </div>
      <div>
        <h2 className='font-semibold mb-1'>Explore</h2>
        <ul className='text-white/70'>
          {navLinks.map(({ href, label }) => <li key={href}><Link href={href} className='inline-flex items-center min-h-[44px] min-w-[44px] hover:text-white'>{label}</Link></li>)}
        </ul>
      </div>
      <div>
        <h2 className='font-semibold mb-1'>Listen</h2>
        <ul className='text-white/70'>
          {listen.map(({ href, label }) => <li key={href}><a href={href} target='_blank' rel='noopener noreferrer' className='inline-flex items-center min-h-[44px] min-w-[44px] hover:text-white'>{label}</a></li>)}
        </ul>
      </div>
    </div>
    <p className='wrap mt-12 pt-6 border-t border-white/15 text-sm text-white/60' suppressHydrationWarning>© {new Date().getFullYear()} Ishita Vishwakarma. All rights reserved.</p>
  </footer>
)

export default Footer
