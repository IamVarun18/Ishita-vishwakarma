import React, { useState } from 'react'
import { contacts } from '@/data/site'

// Web3Forms only accepts messages sent straight from the browser on its free plan, not through our own server.
// Its access key is meant to be public. It is set as WEB3FORMS_KEY (see .env.example).
const ACCESS_KEY = process.env.WEB3FORMS_KEY

const inputClass = 'w-full bg-lightpink border border-transparent focus:border-red focus:outline-none p-3 rounded-xl placeholder:text-brown/50'

const Field = ({ label, className = '', children }) => (
  <label className={`block ${className}`}>
    <span className='block text-sm font-medium mb-1'>{label}</span>
    {children}
  </label>
)

const ContactForm = ({ asPage = false }) => {
  const [result, setResult] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const Heading = asPage ? 'h1' : 'h2'

  const onSubmit = async event => {
    event.preventDefault()
    const form = event.currentTarget
    if (!ACCESS_KEY) {
      setResult({ ok: false, text: 'The form is not available right now. Please email us instead.' })
      return
    }
    setIsSubmitting(true)
    setResult(null)
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          access_key: ACCESS_KEY,
          subject: 'New message from the Ishita Vishwakarma website',
          from_name: 'Ishita Vishwakarma website'
        })
      })
      const data = await response.json()
      if (data.success) {
        setResult({ ok: true, text: 'Thank you! Your message has been sent.' })
        form.reset()
      } else {
        setResult({ ok: false, text: data.message || 'Something went wrong. Please try again.' })
      }
    } catch {
      setResult({ ok: false, text: 'Could not send your message. Please try again or email us.' })
    }
    setIsSubmitting(false)
  }

  return (
    <section id='contact' className={`section bg-white ${asPage ? '!pt-32 lg:!pt-40' : ''}`}>
      <div className='wrap grid md:grid-cols-[1fr_1.3fr] lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-20'>
        <div>
          <p className='eyebrow'>Get in touch</p>
          <Heading className='heading mt-3 md:max-lg:!text-4xl'>Let&apos;s make music together</Heading>
          <p className='mt-4 text-brown/70'>For shows, collaborations and business queries, write to us directly or use the form.</p>
          <dl className='mt-6 space-y-3'>
            {contacts.map(({ label, value, href }) => (
              <div key={label}>
                <dt className='text-sm font-semibold text-red'>{label}</dt>
                <dd><a href={href} className='inline-flex items-center min-h-[44px] hover:underline [overflow-wrap:anywhere]'>{value}</a></dd>
              </div>
            ))}
          </dl>
        </div>
        <form className='rounded-3xl border border-pink shadow-md p-5 lg:p-10 grid sm:grid-cols-2 gap-5 content-start' onSubmit={onSubmit}>
          {/* Hidden from people. Spam bots tick it, and Web3Forms then drops the message. */}
          <input type='checkbox' name='botcheck' className='hidden' tabIndex={-1} autoComplete='off' aria-hidden='true' />
          <Field label='Name'><input type='text' name='name' autoComplete='name' className={inputClass} required /></Field>
          <Field label='Email'><input type='email' name='email' autoComplete='email' className={inputClass} required /></Field>
          <Field label='Phone (optional)' className='sm:col-span-2'><input type='tel' name='phone' autoComplete='tel' className={inputClass} /></Field>
          <Field label='Message' className='sm:col-span-2'><textarea name='message' className={`${inputClass} h-36`} required /></Field>
          <div className='sm:col-span-2 flex flex-wrap items-center gap-4'>
            <button type='submit' disabled={isSubmitting} className='button button-primary disabled:opacity-60 disabled:cursor-not-allowed'>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
            <p role='status' className={result?.ok ? 'text-[#15803d]' : 'text-red'}>{result?.text}</p>
          </div>
        </form>
      </div>
    </section>
  )
}

export default ContactForm
