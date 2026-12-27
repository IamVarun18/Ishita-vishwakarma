import Link from 'next/link'
import FadeIn from '@/components/global/FadeIn'
import { shows } from '@/data/site'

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
          <div>
            <h2 className='heading'>Bring Ishita to your stage</h2>
            <p className='mt-3 lg:text-lg'>Concerts, festivals, weddings and corporate events.</p>
          </div>
          <Link href='/contact' className='button bg-white text-red hover:bg-lightpink shrink-0 self-start lg:self-auto'>Book a Show</Link>
        </div>
      )}
    </FadeIn>
  </section>
)

export default Shows
