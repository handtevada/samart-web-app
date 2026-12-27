import PageHead from "@/components/PageHead";
import { external, site } from "@/lib/site";

export default function Contact() {
  return (
    <main>
      <PageHead
        title="ติดต่อเรา"
        kid={{
          cm: 75,
          heads: 3.5,
          hair: "topknot",
          top: "#ffffff",
          bottom: "#f57f30",
          pose: "wave",
        }}
      >
        โทรมาถาม ทักแชท หรือนัดเข้ามาเดินดูสถานที่จริงได้
      </PageHead>

      <section className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <h2 className="text-lg text-ink-soft">โทรศัพท์</h2>
          <a
            href={site.phoneHref}
            className="text-4xl font-bold whitespace-nowrap hover:underline md:text-5xl"
          >
            {site.phone}
          </a>
          <p className="mt-2">จันทร์ – ศุกร์ 07:00 – 17:00 น.</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href={site.line} {...external} className="btn btn-solid">
              LINE
            </a>
            <a href={site.messenger} {...external} className="btn btn-line">
              Messenger
            </a>
          </div>
          <p className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
            <a href={site.facebook} {...external} className="link">
              เพจ Facebook
            </a>
            <a href={`mailto:${site.email}`} className="link">
              ส่งอีเมล
            </a>
          </p>

          <h2 className="mt-12 text-lg text-ink-soft">ที่อยู่</h2>
          <address className="text-xl leading-relaxed font-semibold not-italic">
            เลขที่ 9 ซ.รังสิต-นครนายก 57
            <br />
            ถ.รังสิต-นครนายก ต.ประชาธิปัตย์
            <br />
            อ.ธัญบุรี จ.ปทุมธานี 12130
          </address>
          <p className="mt-2">ปากซอยอยู่ช่วงคลอง 2 มีที่จอดรถ</p>
        </div>

        <div>
          <iframe
            src={site.mapEmbed}
            className="h-96 w-full lg:h-[34rem]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="แผนที่สามารถเอ็ดดูแคร์เนอสเซอรี่"
          />
          <a href={site.directions} {...external} className="link mt-5 inline-block">
            ขอเส้นทางใน Google Maps
          </a>
        </div>
      </section>
    </main>
  );
}
