import { FaInstagram, FaYoutube } from 'react-icons/fa'
import FadeIn from '@/components/global/FadeIn'
import { shows, socials, YOUTUBE_CHANNEL } from '@/data/site'

const instagram = socials.find(({ id }) => id === 'instagram').href

const Shows = () => (
  <section className='on-dark section bg-red text-white'>
    <FadeIn className='wrap'>
      {shows.length > 0 ? (
        <>
          <h2 className='heading mb-8'>Upcoming Shows</h2>
          <ul className='divide-y divide-white/25 border-y border-white/25'>
            {shows.map(show => (
              <li key={`${show.date}-${show.title}`} className='py-5 flex flex-wrap items-center gap-x-10 gap-y-2'>
                <span className='font-semibold w-32'>{show.date}</span>
                <span className='flex-1 min-w-[200px]'><strong className='block text-lg font-semibold'>{show.title}</strong>{show.venue}</span>
                {show.link && <a href={show.link} target='_blank' rel='noopener noreferrer' className='button button-light'>Tickets</a>}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-8'>
          <h2 className='heading'>Be part of my musical journey</h2>
          <div className='flex flex-wrap gap-3 shrink-0'>
            <a href={YOUTUBE_CHANNEL} target='_blank' rel='noopener noreferrer' className='button gap-2 bg-white text-red hover:bg-lightpink'><FaYoutube className='h-5 w-5' aria-hidden='true' />YouTube</a>
            <a href={instagram} target='_blank' rel='noopener noreferrer' className='button gap-2 bg-white text-red hover:bg-lightpink'><FaInstagram className='h-5 w-5' aria-hidden='true' />Instagram</a>
          </div>
        </div>
      )}
    </FadeIn>
  </section>
)

export default Shows
