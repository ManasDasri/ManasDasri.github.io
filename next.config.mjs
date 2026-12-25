const live = process.env.NODE_ENV === 'development';

const nextConfig = {
  output: live ? undefined : 'export',
  distDir: live ? '.next-dev' : '.next',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
