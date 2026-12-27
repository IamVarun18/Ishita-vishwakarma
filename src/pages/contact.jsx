import { ContactForm } from '@/components'
import PublicLayout from '@/layouts/public'

const Contact = () => {
  return (
    <PublicLayout title='Contact | Ishita Vishwakarma'>
      <ContactForm asPage />
    </PublicLayout>
  )
}

export default Contact
