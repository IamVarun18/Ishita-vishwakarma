import PublicLayout from '@/layouts/public';
import { Aboutfront, ContactForm, Indiagt, Winner } from '@/components';




const About = () => {
  return (
    <PublicLayout title='About | Ishita Vishwakarma'>
      <Aboutfront />
      <Winner />
      <Indiagt/>
      
      <ContactForm/>
    </PublicLayout>
  );
};

export default About;
