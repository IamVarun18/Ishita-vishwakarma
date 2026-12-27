import Head from "next/head";
import Footer from "./Footer";
import Navbar from "./Navbar";

const HERO_IMAGE = 'https://ik.imagekit.io/zftwymhqf/main%20images/3e9adc8c-ce74-44f3-8637-be14af95a27c.JPG?updatedAt=1736441505737'
const DEFAULT_DESCRIPTION = "Ishita Vishwakarma — Award-winning Indian singer, winner of Zee TV Sa Re Ga Ma Pa 2019, 1st Runner Up on India's Got Talent. Singer, performer, and music artist."

const PublicLayout = ({ children = <></>, title = "Ishita Vishwakarma | Singer & Performer", description, ogImage }) => {
  const metaDescription = description || DEFAULT_DESCRIPTION
  const metaImage = ogImage || HERO_IMAGE
  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <link rel="icon" href="/favicon.ico?v=4" sizes="48x48" />
        <link rel="icon" href="/favicon.svg?v=4" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=4" />
        <meta name="theme-color" content="#260609" />
        <meta name="description" content={metaDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:image" content={metaImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={metaImage} />
      </Head>
      <Navbar />
      <main className="w-full relative">
        {children}
      </main>
      <Footer />
    </>
  )
}

export default PublicLayout
