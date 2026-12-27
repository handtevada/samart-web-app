import Image from "next/image";
import Link from "next/link";
import AgeTape from "@/components/AgeTape";
import HeightChart from "@/components/HeightChart";
import Ratios from "@/components/Ratios";
import { external, site } from "@/lib/site";

const programs = [
  {
    title: "ดูแลเด็กเล็ก",
    age: "3 เดือน – 2 ปี",
    range: [3, 24],
    items: [
      "ดูแลโดยครูพี่เลี้ยงที่ผ่านการอบรม",
      "มีแพทย์กำกับดูแลสุขภาพ",
      "ส่งเสริมพัฒนาการตามวัย",
      "เข้มงวดเรื่องความสะอาดและสุขอนามัย",
    ],
  },
  {
    title: "เตรียมหนูน้อยก่อนไปโรงเรียน",
    age: "2 – 4 ปี",
    range: [24, 48],
    items: [
      "ปูทักษะพื้นฐานทางวิชาการ",
      "ฝึกเข้าสังคมและอยู่ร่วมกับเพื่อน",
      "กิจกรรมเสริมจินตนาการ",
      "พัฒนากล้ามเนื้อมัดเล็กและมัดใหญ่",
    ],
  },
  {
    title: "โปรแกรมปรับพฤติกรรม",
    age: "ดูแลเป็นรายบุคคล",
    items: ["ใช้กิจกรรมเชิงบวก", "ลดพฤติกรรมที่ไม่พึงประสงค์", "เสริมความมั่นใจในตนเอง", "ผู้เชี่ยวชาญให้คำปรึกษา"],
  },
];

export default function Home() {
  return (
    <main>
      <section className="overflow-hidden bg-wall">
        <div className="wrap pt-12 pb-12 md:pt-16 lg:pb-0">
          <h1 className="max-w-4xl text-[2.1rem] sm:text-5xl lg:text-6xl">
            <span className="inline-block">เนอสเซอรี่</span>
            <span className="inline-block">ที่มีคุณหมอดูแล</span>{" "}
            <span className="inline-block">ตั้งแต่ 3 เดือน</span>{" "}
            <span className="inline-block">จนถึง 6 ขวบ</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg md:text-xl">
            สามารถเอ็ดดูแคร์เนอสเซอรี่ อยู่ในซอยรังสิต-นครนายก 57 คลอง 2 ดูแลโดยครูปฐมวัยและ นพ.สามารถ จำปี
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={site.line} {...external} className="btn btn-solid">
              คุยกับเราทาง LINE
            </a>
            <a href={site.messenger} {...external} className="btn btn-line">
              Messenger
            </a>
          </div>
        </div>
        <div className="lg:-mt-12">
          <HeightChart />
        </div>
      </section>

      <section className="wrap py-16 md:py-28">
        <h2 className="text-3xl md:text-4xl">ลูกอายุเท่าไร เริ่มตรงไหนดี</h2>
        <div className="mt-10">
          {programs.map((p) => (
            <div
              key={p.title}
              className="grid gap-x-12 gap-y-5 border-t border-rule py-9 md:grid-cols-2"
            >
              <div>
                <h3 className="text-2xl">{p.title}</h3>
                <p className="mb-4 text-lg text-ink-soft">{p.age}</p>
                {p.range && <AgeTape from={p.range[0]} to={p.range[1]} />}
              </div>
              <ul className="md:pt-1">
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link href="/services" className="link">
          รูปแบบการฝากและหลักสูตรทั้งหมด
        </Link>
      </section>

      <section className="bg-[#fff1c9]">
        <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl">ครูหนึ่งคน ดูแลเด็กกี่คน</h2>
            <p className="mt-4 max-w-md">
              ยิ่งเล็กยิ่งต้องใกล้ชิด เราจึงแบ่งอัตราส่วนตามวัย โดยครูจบปริญญาตรี สาขาการศึกษาปฐมวัย
            </p>
          </div>
          <Ratios />
        </div>
      </section>

      <section className="wrap grid gap-12 py-16 md:py-28 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <div className="relative aspect-video bg-ink">
            <iframe
              src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fweb.facebook.com%2Fsamarteducarenursery%2Fvideos%2F2070428239837605%2F&show_text=false&width=560&t=0"
              title="วิดีโอตัวอย่างกล้องวงจรปิดภายในเนอสเซอรี่"
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            />
          </div>
          <p className="mt-3 text-base text-ink-soft">ตัวอย่างระบบกล้องวงจรปิดของเรา</p>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl">ระหว่างวันที่ลูกอยู่กับเรา</h2>
          <dl className="mt-6 space-y-5">
            <div>
              <dt className="text-xl font-bold">กล้องวงจรปิดทั่วบริเวณ</dt>
              <dd>ให้คุณพ่อคุณแม่อุ่นใจระหว่างที่ลูกอยู่กับเรา</dd>
            </div>
            <div>
              <dt className="text-xl font-bold">อาหารที่คุณหมอดูแล</dt>
              <dd>นพ.สามารถ จำปี เป็นผู้พัฒนาและดูแลเมนู สะอาด ถูกหลักอนามัย</dd>
            </div>
            <div>
              <dt className="text-xl font-bold">รับส่งสะดวก</dt>
              <dd>อยู่ในซอยรังสิต-นครนายก 57 มีที่จอดรถ เปิด 07:00 – 17:00 น.</dd>
            </div>
          </dl>
          <a href={site.photos} {...external} className="link mt-8 inline-block">
            ดูรูปกิจกรรมของเด็กๆ บน Facebook
          </a>
        </div>
      </section>

      <section className="border-t border-rule">
        <div className="wrap grid items-center gap-8 py-14 sm:grid-cols-[15rem_1fr] md:gap-14">
          <a href="/img/certificate.jpg" {...external}>
            <Image
              src="/img/certificate.jpg"
              alt="ใบรับรอง Clean Together จากกรมอนามัย ออกให้สามารถเอ็ดดูแคร์เนอสเซอรี่"
              width={1440}
              height={1000}
              className="h-auto w-full"
            />
          </a>
          <div>
            <h2 className="text-2xl">ผ่านมาตรฐานกรมอนามัย กระทรวงสาธารณสุข</h2>
            <p className="mt-2 max-w-xl text-ink-soft">
              ใบรับรองด้านความสะอาดและการป้องกันโรค COVID-19 สำหรับศูนย์พัฒนาเด็กเล็ก ออกให้เมื่อ 20 มิถุนายน 2563
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
