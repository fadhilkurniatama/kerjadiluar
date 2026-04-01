/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    domains: [
      'avatars.githubusercontent.com',
      'www.gravatar.com',
      'res.cloudinary.com',
      'lh3.googleusercontent.com',
      'picsum.photos',
      'images.unsplash.com',
      'i.ytimg.com',
      'encrypted-tbn0.gstatic.com',
      'lelogama.go-jek.com',
      'logodownload.org',
      'assets.tokopedia.net',
      'seeklogo.com',
      'storage.googleapis.com',
      'media.istockphoto.com',
      'i0.wp.com',
      'dummyimage.com',
    ],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

module.exports = nextConfig;
