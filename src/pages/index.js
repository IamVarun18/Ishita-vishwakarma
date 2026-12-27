import {
  AboutMe,
  ContactForm,
  Gallery,
  Homepage,
  Musiclib,
  Shows,
  PopularReleases,
  Videos,
} from "@/components";

import PublicLayout from "@/layouts/public";

const Index = () => {
  return (
    <PublicLayout>
      <Homepage />
      <AboutMe />
      <PopularReleases />
      <Musiclib />
      <Videos />
      <Gallery />
      <Shows />
      <ContactForm />
    </PublicLayout>
  );
};

export default Index;
