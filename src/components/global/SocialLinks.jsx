import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { socials } from '@/data/site'

const icons = { facebook: FaFacebookF, instagram: FaInstagram, youtube: FaYoutube, x: FaXTwitter, linkedin: FaLinkedinIn }

const SocialLinks = ({ className = '' }) => (
  <div className={`flex items-center gap-1 ${className}`}>
    {socials.map(({ id, label, href }) => {
      const Icon = icons[id]
      return (
        <a key={id} href={href} target='_blank' rel='noopener noreferrer' aria-label={label} className='p-3 hover:text-pink transition-colors'>
          <Icon className='h-5 w-5' />
        </a>
      )
    })}
  </div>
)

export default SocialLinks
