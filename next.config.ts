import type { NextConfig } from "next";
const config: NextConfig = {
  async headers() {
    return [
      {
        source: "/cv/:path*",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="Mohammed-Azzouzi-CV.pdf"',
          },
        ],
      },
    ];
  },
};
export default config;
