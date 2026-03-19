/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: 'https://task-management-system-5dgc.onrender.com/api' || 'http://localhost:4000/api',
  },
};

module.exports = nextConfig;
