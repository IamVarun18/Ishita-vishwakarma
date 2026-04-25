import React, { useState } from 'react'

const ContactForm = () => {
  const [result, setResult] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onSubmit = async event => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult('')
    const formData = new FormData(event.target)

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(formData))
    })

    const data = await response.json()
    setIsSubmitting(false)

    if (data.success) {
      setResult('Form Submitted Successfully')
      event.target.reset()
    } else {
      setResult(data.message)
    }
  }

  return (
    <div className='relative bg-white'>

      {/* Main content */}
      <div className='flex flex-col-reverse lg:flex-row justify-center items-center lg:h-screen py-12 lg:py-0 px-[5%]'>

        {/* Left — Business Queries */}
        <div className='w-full lg:w-auto lg:flex-1'>
          <div className='flex flex-col gap-4 mt-10 lg:mt-0'>
            <h2 className='text-3xl lg:text-4xl font-bold text-textpink'>
              For Business Queries:
            </h2>
            <p className='text-base lg:text-lg'>
              Let&apos;s collaborate and make music together! Text or email us at:
            </p>

            <div>
              <p className='text-lg font-semibold text-textpink'>Text:</p>
              <p>+91 98 76 54 32 10</p>
            </div>

            <div>
              <p className='text-lg font-semibold text-textpink'>Mail:</p>
              <p>Ishitavishwakarma@gmail.com</p>
            </div>

            <div>
              <p className='text-lg font-semibold text-textpink'>For Shows:</p>
              <a href='mailto:ishitaonstage@gmail.com' className='hover:underline'>
                ishitaonstage@gmail.com
              </a>
            </div>

            <div>
              <p className='text-lg font-semibold text-textpink'>For Collaborations:</p>
              <a href='mailto:singer.ishita.official@gmail.com' className='hover:underline'>
                singer.ishita.official@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Right — Contact Form */}
        <div className='w-full lg:flex-[2]'>
          <div className='flex flex-col gap-4'>
            <h2 className='text-3xl lg:text-4xl font-bold text-textpink'>
              Send Me A Message:
            </h2>
            <p className='text-base lg:text-lg'>
              Complete this form and we will respond promptly. Share the love.
            </p>

            <form className='mt-4 space-y-4' onSubmit={onSubmit}>
              <div className='flex flex-col lg:flex-row gap-4'>
                <input
                  type='text'
                  name='name'
                  placeholder='Your Name'
                  className='flex-1 border-none bg-lightpink p-3 rounded-lg text-textpink'
                  required
                />
                <input
                  type='email'
                  name='email'
                  placeholder='Your Email'
                  className='flex-1 border-none bg-lightpink p-3 rounded-lg text-textpink'
                  required
                />
                <input
                  type='tel'
                  name='phone'
                  placeholder='Your Number'
                  className='flex-1 border-none bg-lightpink p-3 rounded-lg'
                />
              </div>

              <textarea
                name='message'
                placeholder='Message'
                className='w-full p-3 border-none bg-lightpink rounded-lg h-32'
                required
              />

              <button
                type='submit'
                disabled={isSubmitting}
                className='bg-red text-white px-6 py-2 rounded-lg disabled:opacity-60 disabled:cursor-not-allowed'
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>

            {result && (
              <span className='text-green-500'>{result}</span>
            )}
          </div>
        </div>

      </div>

      {/* Footer — always below the form in document flow */}
      <footer className='w-full text-center py-4 lg:absolute lg:bottom-0'>
        <p className='text-textpink'>
          Copyright © 2024 All rights reserved by IV
        </p>
      </footer>

    </div>
  )
}

export default ContactForm
