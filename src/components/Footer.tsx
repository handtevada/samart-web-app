import Link from "next/link";
import { external, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-orange">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <p className="text-2xl leading-snug font-bold md:text-3xl">แวะมาดูสถานที่ก่อนได้</p>
          <a
            href={site.phoneHref}
            className="mt-3 inline-block text-4xl font-bold hover:underline md:text-5xl"
          >
            {site.phone}
          </a>
          <p className="mt-3">จันทร์ – ศุกร์ 07:00 – 17:00 น.</p>
        </div>
        <address className="not-italic">
          สามารถเอ็ดดูแคร์เนอสเซอรี่
          <br />
          เลขที่ 9 ซ.รังสิต-นครนายก 57
          <br />
          ต.ประชาธิปัตย์ อ.ธัญบุรี
          <br />
          จ.ปทุมธานี 12130
        </address>
        <nav aria-label="ลิงก์ท้ายหน้า" className="grid grid-cols-2 content-start gap-x-4">
          <Link href="/services" className="hover:underline">
            บริการ
          </Link>
          <a href={site.line} {...external} className="hover:underline">
            LINE
          </a>
          <Link href="/about" className="hover:underline">
            เกี่ยวกับเรา
          </Link>
          <a href={site.messenger} {...external} className="hover:underline">
            Messenger
          </a>
          <Link href="/careers" className="hover:underline">
            ร่วมงานกับเรา
          </Link>
          <a href={site.facebook} {...external} className="hover:underline">
            Facebook
          </a>
          <Link href="/contact" className="hover:underline">
            ติดต่อ
          </Link>
          <a href={`mailto:${site.email}`} className="hover:underline">
            อีเมล
          </a>
        </nav>
      </div>
      <p className="wrap pb-6 text-sm">© 2026 Samart Edu-Care Nursery</p>
    </footer>
  );
}
