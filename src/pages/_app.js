import { Playfair_Display, Poppins } from 'next/font/google';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '@/styles/globals.css';
import '@/styles/Slider_about.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-poppins' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export default function App({ Component, pageProps }) {
  return (
    <div className={`${poppins.variable} ${playfair.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}
