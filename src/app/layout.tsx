import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "HI-FOODS – Giải pháp thực phẩm cho doanh nghiệp, đại lý & xuất khẩu",
  description: "Nguồn cung ổn định - chất lượng đồng đều - chuẩn quốc tế, sẵn sàng đồng hành cùng mọi quy mô kinh doanh.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap" />
      </head>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-montserrat)] text-[#333]">
        <script src="/demo-form.js" async />{children}  <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
