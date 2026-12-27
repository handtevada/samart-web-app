import Link from "next/link";
import PageHead from "@/components/PageHead";
import Ratios from "@/components/Ratios";

const curriculum = [
  ["บูรณาการหลักสูตรออสเตรเลีย", "ให้เด็กคุ้นเคยทั้งภาษาไทยและภาษาอังกฤษ เตรียมพร้อมสำหรับการเรียนในอนาคต"],
  ["Brain-Based Learning", "พัฒนาสมองทั้งซีกซ้ายและขวา ประสาทสัมผัส และจิตใต้สำนึก ผ่านความสนุก"],
  ["พัฒนาการแบบองค์รวม", "ครบทั้งร่างกาย อารมณ์ จิตใจ สังคม และสติปัญญา"],
  ["ดูแลโดยทีมแพทย์และผู้เชี่ยวชาญ", "นพ.สามารถ จำปี ควบคุมดูแลเรื่องสุขภาพ ความปลอดภัย และโภชนาการ"],
];

export default function Services() {
  return (
    <main>
      <PageHead
        title="บริการและหลักสูตร"
        kid={{
          cm: 87,
          heads: 3.8,
          hair: "bob",
          top: "#f57f30",
          bottom: "#1c2c50",
          skirt: true,
          pose: "wave",
          skin: "#d9a47a",
        }}
      >
        รับดูแลเด็กอายุ 3 เดือน – 6 ปี เลือกรูปแบบการฝากได้ตามที่ครอบครัวสะดวก
      </PageHead>

      <section className="wrap py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl">ฝากได้แบบไหนบ้าง</h2>
        <dl className="mt-8 border-b border-rule">
          {[
            ["รูปแบบ", "รายเดือนเต็มวัน, รายเดือนครึ่งวัน, รายวัน หรือรายชั่วโมง"],
            ["วัยที่รับ", "เด็กเล็ก 3 เดือนขึ้นไป และเด็กก่อนวัยเรียน 1 – 4 ปี"],
            ["เวลา", "07:00 – 17:00 น."],
            ["วันทำการ", "จันทร์ – ศุกร์ หยุดเสาร์ – อาทิตย์ วันหยุดนักขัตฤกษ์อาจมีการเปลี่ยนแปลง"],
          ].map(([term, detail]) => (
            <div
              key={term}
              className="grid gap-x-8 border-t border-rule py-5 sm:grid-cols-[10rem_1fr]"
            >
              <dt className="text-ink-soft">{term}</dt>
              <dd className="text-xl leading-relaxed font-semibold">{detail}</dd>
            </div>
          ))}
        </dl>
        <Link href="/contact" className="btn btn-solid mt-9">
          นัดเข้ามาดูสถานที่
        </Link>
      </section>

      <section className="bg-[#fff1c9]">
        <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl">อัตราส่วนครูต่อเด็ก</h2>
            <p className="mt-4 max-w-md">ดูแลโดยบุคลากรที่จบปริญญาตรี สาขาการศึกษาปฐมวัย</p>
          </div>
          <Ratios />
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <h2 className="text-3xl md:text-4xl">เด็กๆ ได้เรียนอะไร</h2>
        <div className="space-y-8">
          {curriculum.map(([title, text]) => (
            <div key={title}>
              <h3 className="text-xl">{title}</h3>
              <p className="mt-1 max-w-xl">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
