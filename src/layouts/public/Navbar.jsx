import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { FaBars, FaTimes } from 'react-icons/fa'
import SocialLinks from '@/components/global/SocialLinks'
import { navLinks } from '@/data/site'

const Navbar = () => {
  const { pathname } = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = event => event.key === 'Escape' && setIsMenuOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isMenuOpen])

  // Only the home page has a dark photo behind the bar.
  const isTransparent = pathname === '/' && !isScrolled

  return (
    <>
      <header className={`on-dark fixed inset-x-0 top-0 z-40 text-white transition-colors duration-300 ${isTransparent ? 'bg-transparent' : 'bg-brown/95 shadow-lg'}`}>
        <div className='flex items-center justify-between h-[72px] px-5 md:px-10 lg:px-12'>
          <Link href='/' aria-label='Ishita Vishwakarma, home'>
            <img src='/logo.svg' alt='Ishita Music' width={188} height={100} className='h-11 w-auto' />
          </Link>
          <nav aria-label='Main' className='hidden lg:flex gap-10'>
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined} className={`py-2.5 border-b-2 transition-colors hover:border-pink ${pathname === href ? 'border-red font-medium' : 'border-transparent'}`}>{label}</Link>
            ))}
          </nav>
          <SocialLinks className='hidden lg:flex' />
          <button className='lg:hidden p-3 -mr-3' aria-label='Open menu' aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen(true)}><FaBars className='h-6 w-6' /></button>
        </div>
      </header>
      {isMenuOpen && (
        <div role='dialog' aria-modal='true' aria-label='Menu' className='on-dark lg:hidden fixed inset-0 z-50 bg-brown text-white overflow-y-auto flex flex-col px-5 md:px-10 pb-8'>
          <div className='flex justify-end items-center h-[72px] shrink-0'>
            <button autoFocus className='p-3 -mr-3' aria-label='Close menu' onClick={() => setIsMenuOpen(false)}><FaTimes className='h-6 w-6' /></button>
          </div>
          <nav aria-label='Mobile' className='flex flex-col gap-1 my-auto py-4'>
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} onClick={() => setIsMenuOpen(false)} className={`font-serif text-4xl py-2 ${pathname === href ? 'text-textpink' : ''}`}>{label}</Link>
            ))}
          </nav>
          <SocialLinks className='-ml-3' />
        </div>
      )}
    </>
  )
}

export default Navbar
