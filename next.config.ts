import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mục menu "Tips" (đặt từ admin) trỏ /tips — chuyển về trang Cẩm nang ngọc thay vì 404.
  async redirects() {
    return [{ source: "/tips", destination: "/cam-nang-ngoc", permanent: false }];
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
