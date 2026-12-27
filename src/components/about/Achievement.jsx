import Image from 'next/image'
import FadeIn from '@/components/global/FadeIn'

const Achievement = ({ logo, logoAlt, show, title, children, reverse = false, className = '', logoClassName = '' }) => (
  <section className={`section ${className}`}>
    <div className={`wrap flex flex-col items-start md:items-center gap-6 md:gap-12 lg:gap-20 ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
      <FadeIn className='shrink-0'>
        <Image className={`w-36 md:w-48 lg:w-72 h-auto ${logoClassName}`} src={logo} alt={logoAlt} width={500} height={500} />
      </FadeIn>
      <FadeIn delay={150}>
        <p className='eyebrow'>{show}</p>
        <h2 className='heading mt-3'>{title}</h2>
        <div className='mt-5 space-y-4 lg:text-lg leading-relaxed text-brown/70'>{children}</div>
      </FadeIn>
    </div>
  </section>
)

export default Achievement
