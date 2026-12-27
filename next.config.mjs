/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Makes the contact form's Web3Forms key available in the browser, where it has to be sent from.
  env: { WEB3FORMS_KEY: process.env.WEB3FORMS_KEY || '' },
};

export default nextConfig;
