/** @type {import('next').NextConfig} */
const nextConfig = {
  // Дозволяємо обидва роутера працювати разом
  reactStrictMode: true,
  
  // Важливо: Pages Router має пріоритет для /
  // App Router буде працювати для /modern/*
  
  images: {
    domains: ['api.eco-monitoring.gov.ua'],
    formats: ['image/webp', 'image/avif'],
  },
}

module.exports = nextConfig;