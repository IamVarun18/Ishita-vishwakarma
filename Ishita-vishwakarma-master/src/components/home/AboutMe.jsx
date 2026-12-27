import Link from 'next/link'

const AboutMe = () => {
  return (
    <div className='lg:h-screen h-auto w-full flex justify-center lg:items-center overflow-x-hidden py-16 lg:py-0'>
      <div className='w-[90%] lg:w-[80%] lg:h-[75%] flex flex-col lg:flex-row justify-center items-center lg:items-start gap-8 lg:gap-0'>

        {/* Image */}
        <div className='h-56 w-56 lg:h-[90%] lg:w-auto lg:flex-auto relative flex justify-center lg:justify-normal shrink-0'>
          <div className='w-full h-full overflow-hidden lg:absolute lg:inset-y-10 lg:inset-x-[-70px] z-10'>
            <img
              className='w-full h-full object-cover drop-shadow-xl lg:relative lg:translate-x-6 lg:translate-y-6'
              src='https://ik.imagekit.io/zftwymhqf/main%20images/IMG_0549.JPG?updatedAt=1736441531809'
              alt='Ishita Vishwakarma'
            />
          </div>
        </div>

        {/* Text */}
        <div className='flex flex-col gap-4 lg:basis-2/3 lg:h-full justify-center'>
          <h1 className='text-red text-4xl lg:text-8xl lg:font-normal lg:px-8'>
            About Me
          </h1>

          <p className='lg:px-8 text-base lg:text-2xl'>
            Hey there, Music lovers! Welcome to my World, where every note
            tells a story and every melody connects hearts. I&apos;m Ishita
            Vishwakarma, the proud winner of Zee TV&apos;s Sa Re Ga Ma Pa 2019, and
            they call me &apos;Chhoti Lata Ji&apos; for my love of timeless classics.
          </p>

          <p className='lg:px-8 text-sm lg:text-xl'>
            My musical path has led me to incredible milestones — from
            collaborating with Arijit Singh on Pyar Hai Toh Hai (2023) to being
            honored as the Brand Ambassador of Lado Abhiyan and receiving the
            esteemed DHRUV Tara Award.
          </p>

          <p className='lg:px-8 text-sm lg:text-xl'>
            So, come along — let&apos;s lose ourselves in the magic of music together!
          </p>

          <Link href='/about'>
            <span className='lg:px-8 underline text-sm lg:text-base cursor-pointer'>Learn more</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AboutMe
