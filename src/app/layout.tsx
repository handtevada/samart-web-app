import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { looped } from "@/lib/font";

export const metadata: Metadata = {
  title: "Samart Edu-Care Nursery | สามารถเอ็ดดูแคร์เนอสเซอรี่ รังสิต-นครนายก ปทุมธานี",
  description:
    "เนอสเซอรี่รังสิต รับดูแลเด็กและเตรียมอนุบาลโดยครูปฐมวัยและทีมแพทย์ พัฒนาการสมวัย ปลอดภัย อบอุ่น สถานที่สะอาด เดินทางสะดวกย่านรังสิต-ปทุมธานี",
  keywords: [
    "เนอสเซอรี่ รังสิต - นครนายก",
    "รับเลี้ยงเด็ก รังสิต - นครนายก",
    "ฝากเลี้ยงเด็ก รังสิต - นครนายก",
    "เตรียมอนุบาล รังสิต - นครนายก",
    "ศูนย์พัฒนาเด็กเล็ก รังสิต - นครนายก",
    "Samart Edu-Care Nursery",
    "สามารถเอ็ดดูแคร์",
  ],
  openGraph: {
    title: "Samart Edu-Care Nursery | เนอสเซอรี่ รังสิต-นครนายก ปทุมธานี",
    description:
      "เนอสเซอรี่รังสิต รับดูแลเด็กและเตรียมอนุบาลโดยครูปฐมวัยและทีมแพทย์ พัฒนาการสมวัย ปลอดภัย อบอุ่น สถานที่สะอาด เดินทางสะดวกย่านรังสิต-ปทุมธานี",
    locale: "th_TH",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${looped.variable} font-sans antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
      <GoogleAnalytics gaId="G-L8LLTJ01Q9" />
    </html>
  );
}
