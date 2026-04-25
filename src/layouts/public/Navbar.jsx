import { useState } from 'react'
import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  return (
    <div className='navbar w-[90%] bg-black/40 text-white fixed top-3 left-6 lg:w-[97%] z-50 rounded-lg shadow-md'>
      <div className='navbar-start flex items-center space-x-4'>
        <Link href='/' className='btn btn-ghost normal-case text-xl'>
          <img src='ICONS/Icons/1x/logo.png' alt='Logo' className='h-12' />
        </Link>
      </div>
      <div className='navbar-center hidden lg:flex justify-evenly space-x-4'>
        <ul className='menu menu-horizontal px-1 space-x-6'>
          <li><Link href='/'>Home</Link></li>
          <li><Link href='/about'>About</Link></li>
          <li><Link href='/music'>Music</Link></li>
          <li><Link href='/press'>Press</Link></li>
          <li><Link href='/contact'>Contact</Link></li>
        </ul>
      </div>
      <div className='navbar-end hidden lg:flex space-x-4 items-center align-middle'>
        <div className='flex items-center align-middle space-x-4 mr-6'>
          <Link href='https://www.facebook.com/singer.ishita.official/' target='_blank' rel='noopener noreferrer' aria-label='Facebook'><FaFacebookF className='h-6 w-6' /></Link>
          <Link href='https://www.instagram.com/singer.ishita.official?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==' target='_blank' rel='noopener noreferrer' aria-label='Instagram'><FaInstagram className='h-6 w-6' /></Link>
          <Link href='#' aria-label='Twitter'><FaXTwitter className='h-6 w-6' /></Link>
          <Link href='#' aria-label='LinkedIn'><FaLinkedinIn className='h-6 w-6' /></Link>
          <Link href='https://youtube.com/@singer.ishita.official?si=xoGWRqCPBRM00f-_' target='_blank' rel='noopener noreferrer' aria-label='YouTube'><FaYoutube className='h-6 w-6' /></Link>
        </div>
      </div>
      <div className='navbar-end lg:hidden'>
        <button className='btn btn-ghost' aria-label='Open menu' onClick={() => setIsMenuOpen(true)}>
          <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h8m-8 6h16' />
          </svg>
        </button>
      </div>
      {isMenuOpen && (
        <div className='fixed inset-0 z-50 bg-pink overflow-y-auto flex flex-col items-center py-6 px-4'>
          <div className='w-full flex flex-col items-center flex-1'>
            <button className='self-end text-white m-4' aria-label='Close menu' onClick={() => setIsMenuOpen(false)}>
              <svg xmlns='http://www.w3.org/2000/svg' className='h-auto w-12' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12' />
              </svg>
            </button>
            <ul className='flex flex-col space-y-4 text-white'>
              <li><Link className='text-2xl' href='/' onClick={() => setIsMenuOpen(false)}>Home</Link></li>
              <li><Link className='text-2xl' href='/about' onClick={() => setIsMenuOpen(false)}>About</Link></li>
              <li><Link className='text-2xl' href='/music' onClick={() => setIsMenuOpen(false)}>Music</Link></li>
              <li><Link className='text-2xl' href='/press' onClick={() => setIsMenuOpen(false)}>Press</Link></li>
              <li><Link className='text-2xl' href='/contact' onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
            </ul>
            <div className='flex space-x-6 mt-auto pt-10'>
              <Link href='https://www.facebook.com/singer.ishita.official/' target='_blank' rel='noopener noreferrer' aria-label='Facebook'><FaFacebookF className='h-6 w-6' /></Link>
              <Link href='https://www.instagram.com/singer.ishita.official?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==' target='_blank' rel='noopener noreferrer' aria-label='Instagram'><FaInstagram className='h-6 w-6' /></Link>
              <Link href='#' aria-label='Twitter'><FaXTwitter className='h-6 w-6' /></Link>
              <Link href='#' aria-label='LinkedIn'><FaLinkedinIn className='h-6 w-6' /></Link>
              <Link href='https://youtube.com/@singer.ishita.official?si=xoGWRqCPBRM00f-_' target='_blank' rel='noopener noreferrer' aria-label='YouTube'><FaYoutube className='h-6 w-6' /></Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Navbar
