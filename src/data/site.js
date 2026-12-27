const IMAGEKIT = 'https://ik.imagekit.io/zftwymhqf'

// Serves a resized copy of a photo, so phones don't download the full original.
export const photo = (path, width) => `${IMAGEKIT}/tr:w-${width},q-70/main%20images/${path}`

// Lets the browser pick the smallest photo that still looks sharp on the visitor's screen.
export const photoSrcSet = (path, widths = [480, 800, 1200, 1800]) => widths.map(w => `${photo(path, w)} ${w}w`).join(', ')

export const photos = {
  hero: '3e9adc8c-ce74-44f3-8637-be14af95a27c.JPG',
  portrait: 'IMG_0549.JPG',
  stage: 'IMG_0576.JPG',
}

export const gallery = [
  { path: 'IMG_0576.JPG', alt: 'Ishita Vishwakarma singing on stage in a pink outfit', wide: true },
  { path: 'be9d0eee-e073-45e4-a280-b142b098bb4c.JPG', alt: 'Ishita Vishwakarma singing, seen from the side' },
  { path: 'cle/f9443b24-ebf1-48dc-9f04-2495489a9a81.JPG', alt: 'Ishita Vishwakarma posing with a fellow artist' },
  { path: 'cle/8c5c885d-181c-4660-9a69-36662db0fd01.JPG', alt: 'Ishita Vishwakarma with guests at an event' },
  { path: 'IMG_0549.JPG', alt: 'Ishita Vishwakarma performing with a microphone' },
  { path: 'cle/b40c39b7-132d-4c5b-a917-534d43bf1f6f.JPG', alt: 'Ishita Vishwakarma on stage with a co-performer', wide: true },
]

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/music', label: 'Music' },
  { href: '/press', label: 'Press' },
  { href: '/contact', label: 'Contact' },
]

export const SPOTIFY_ARTIST = 'https://open.spotify.com/artist/2oaus66w5EZnNJo22QGq8Z'
export const APPLE_ARTIST = 'https://music.apple.com/in/artist/ishita-vishwakarma/1183285979'
export const YOUTUBE_CHANNEL = 'https://youtube.com/@singer.ishita.official'

// Add X and LinkedIn here once the profile links are known (icons: see SocialLinks.jsx).
export const socials = [
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/singer.ishita.official/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/singer.ishita.official' },
  { id: 'youtube', label: 'YouTube', href: YOUTUBE_CHANNEL },
]

// Add a { label: 'Phone', value, href: 'tel:+91...' } entry once the real number is known.
export const contacts = [
  { label: 'General', value: 'ishitavishwakarma@gmail.com', href: 'mailto:ishitavishwakarma@gmail.com' },
  { label: 'Shows', value: 'ishitaonstage@gmail.com', href: 'mailto:ishitaonstage@gmail.com' },
  { label: 'Collaborations', value: 'singer.ishita.official@gmail.com', href: 'mailto:singer.ishita.official@gmail.com' },
]

// Upcoming shows. While this is empty the site shows a "follow me" banner instead. Example entry:
// { date: '14 Feb 2027', title: 'Live in Concert', venue: 'Venue name, City', link: 'https://tickets...' }
export const shows = []
