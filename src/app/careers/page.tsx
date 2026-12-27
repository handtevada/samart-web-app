import PageHead from "@/components/PageHead";
import { external, site } from "@/lib/site";

const jobs = [
  {
    title: "ครูผู้นำกิจกรรม",
    en: "Activity Leader Teacher",
    duties: [
      "สอนโดยใช้หลักสูตร Samart Edu-Care",
      "ดูแลความเป็นอยู่และสวัสดิภาพของเด็กๆ",
      "อธิบายหลักสูตรและโปรแกรมการเรียนให้ผู้ปกครองเข้าใจได้",
      "ดูแลความสะอาดและความพร้อมของสถานที่",
      "ทำงาน 5-6 วัน/สัปดาห์ (จันทร์-ศุกร์ และเสาร์หรืออาทิตย์)",
    ],
    needs: [
      "เพศหญิง อายุ 22 ปีขึ้นไป",
      "วุฒิปริญญาตรี (สาขาศึกษาศาสตร์, ปฐมวัย, จิตวิทยาเด็ก หรือที่เกี่ยวข้อง จะพิจารณาเป็นพิเศษ)",
      "หากมีประสบการณ์ในโรงเรียนอนุบาลหรือเนอสเซอรี่จะพิจารณาเป็นพิเศษ",
      "รักเด็ก และเข้าใจพัฒนาการเด็กปฐมวัย",
      "ร้องเพลงได้ดี จังหวะแม่นยำ",
      "มีใจรักงานบริการ ใจเย็น สุภาพ บุคลิกดี สุขภาพแข็งแรง อดทน และร่าเริง",
      "สามารถสื่อสารภาษาอังกฤษได้",
    ],
  },
  {
    title: "ครูผู้ช่วย / พี่เลี้ยง",
    en: "Assistant Teacher / Nanny",
    duties: [
      "ดูแลกิจวัตรประจำวันและสวัสดิภาพของเด็กๆ",
      "ดูแลความสะอาดและความพร้อมของสถานที่",
      "ทำงาน 5 วัน/สัปดาห์ (จันทร์-ศุกร์)",
    ],
    needs: [
      "เพศหญิง อายุ 18 ปีขึ้นไป",
      "วุฒิ ม.6 หรือเทียบเท่าขึ้นไป",
      "หากมีประสบการณ์หรือผ่านการอบรมจะพิจารณาเป็นพิเศษ",
      "รักเด็ก และเข้าใจพัฒนาการเด็กปฐมวัย",
      "มีใจรักงานบริการ ใจเย็น สุภาพ บุคลิกดี สุขภาพแข็งแรง อดทน และร่าเริง",
    ],
  },
];

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-lg">{title}</h3>
      <ul className="mt-2 list-outside list-disc space-y-1.5 pl-5 marker:text-orange">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function CareersPage() {
  return (
    <main>
      <PageHead
        title="ร่วมงานกับเรา"
        kid={{
          cm: 96,
          heads: 4.05,
          hair: "short",
          top: "#ffcd43",
          bottom: "#3f7d68",
          pose: "wave",
        }}
      >
        ตอนนี้เปิดรับ 2 ตำแหน่ง Walk-in เข้ามาพูดคุยกันก่อนได้ค่ะ
      </PageHead>

      <div className="wrap py-8 md:py-14">
        {jobs.map((job) => (
          <section key={job.en} className="border-b border-rule py-12">
            <h2 className="text-3xl">{job.title}</h2>
            <p className="text-ink-soft">{job.en}</p>
            <div className="mt-7 grid gap-x-16 gap-y-8 md:grid-cols-2">
              <List title="หน้าที่" items={job.duties} />
              <List title="คุณสมบัติ" items={job.needs} />
            </div>
          </section>
        ))}

        <section className="grid gap-10 py-14 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-3xl">สมัครอย่างไร</h2>
            <p className="mt-4">
              เข้ามาที่เนอสเซอรี่ได้เลย หรือโทรมาคุยก่อนที่{" "}
              <a href={site.phoneHref} className="link whitespace-nowrap">
                {site.phone}
              </a>
            </p>
            <p className="mt-4">
              เลขที่ 9 ซอยรังสิต-นครนายก 57 ถนนรังสิต-นครนายก ต.ประชาธิปัตย์ อ.ธัญบุรี จ.ปทุมธานี 12130
            </p>
            <p className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
              <a href={`mailto:${site.email}`} className="link">
                สอบถามทางอีเมล
              </a>
              <a href={site.facebook} {...external} className="link">
                เพจ Facebook
              </a>
            </p>
          </div>
          <iframe
            src={site.mapEmbed}
            className="h-80 w-full"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="แผนที่สามารถเอ็ดดูแคร์เนอสเซอรี่"
          />
        </section>
      </div>
    </main>
  );
}
