import FadeIn from '@/components/global/FadeIn'
import { gallery, photo, photoSrcSet } from '@/data/site'

const Gallery = () => (
  <section className='section bg-lightpink'>
    <div className='wrap'>
      <FadeIn>
        <p className='eyebrow'>Moments</p>
        <h2 className='heading mt-3 mb-10'>Gallery</h2>
      </FadeIn>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-5'>
        {gallery.map((item, i) => (
          <FadeIn key={item.path} delay={(i % 3) * 80} className={item.wide ? 'col-span-2' : ''}>
            <a href={photo(item.path, 1800)} target='_blank' rel='noopener noreferrer' aria-label={`Open photo: ${item.alt}`} className='block overflow-hidden rounded-2xl h-52 sm:h-72 md:h-56 lg:h-80'>
              <img src={photo(item.path, 800)} srcSet={photoSrcSet(item.path)} sizes={item.wide ? '(min-width: 768px) 50vw, 90vw' : '(min-width: 768px) 35vw, 70vw'} alt={item.alt} loading='lazy' className='w-full h-full object-cover object-[center_25%] hover:scale-105 transition-transform duration-500' />
            </a>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
)

export default Gallery
