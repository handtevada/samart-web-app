import PageHead from "@/components/PageHead";

const principles = [
  ["Active Learning", "กระตุ้นการปฏิบัติการคิด"],
  ["Behaving", "กระตุ้นการแสดงออก"],
  ["Cooperative Learning", "การเรียนแบบร่วมมือ"],
  ["Discovery Learning", "การเรียนรู้จากการค้นพบ"],
  ["Progress", "ให้เกิดความก้าวหน้า"],
];

export default function About() {
  return (
    <main>
      <PageHead
        title="รู้จักกับเรา"
        kid={{
          cm: 103,
          heads: 4.25,
          hair: "pigtails",
          top: "#ffffff",
          bottom: "#d8483e",
          skirt: true,
        }}
      >
        บ้านหลังที่สองที่ให้ความรัก ความอบอุ่น และพัฒนาการที่เหมาะกับวัย
      </PageHead>

      <section className="wrap grid gap-10 py-16 md:py-28 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <p className="text-3xl leading-normal font-bold text-balance md:text-5xl md:leading-normal">
          “เก่งฉลาด ดึงศักยภาพ สู่อัจฉริยะ”
        </p>
        <div className="space-y-5">
          <p>
            เด็กที่นี่เรียนรู้ผ่านการเล่นอย่างมีความหมาย โดยมี <strong>นพ.สามารถ จำปี</strong> ดูแลเรื่องสุขภาพ
            ความปลอดภัย และโภชนาการอย่างใกล้ชิด
          </p>
          <p>
            ทีมครูจบปริญญาตรี สาขาปฐมวัย และยึดเด็กเป็นศูนย์กลาง (Child Centered) ครอบคลุมทั้ง 5 ด้าน: ร่างกาย
            อารมณ์ จิตใจ สังคม และสติปัญญา
          </p>
        </div>
      </section>

      <section className="bg-[#fff1c9]">
        <div className="wrap grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div>
            <h2 className="text-2xl md:text-3xl">หลักสูตรจากออสเตรเลีย</h2>
            <p className="mt-3">
              เรานำหลักสูตรจากประเทศออสเตรเลียมาบูรณาการ ให้เด็กคุ้นเคยกับทั้งภาษาไทยและภาษาอังกฤษ
              และพร้อมออกไปเจอโลกกว้างอย่างมั่นใจ
            </p>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl">Brain-Based Learning</h2>
            <p className="mt-3">
              จัดการเรียนรู้บนพื้นฐานความรักและการเสริมแรงเชิงบวก เน้นคลื่นสมองต่ำ (Alpha Waves)
              เพื่อสร้างสมาธิและความสุข กระตุ้นสมองทั้งซีกซ้ายและขวาอย่างสมดุล
            </p>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 md:py-28 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <h2 className="text-3xl md:text-4xl">5 หลักการเรียนรู้ของเรา</h2>
        <dl className="border-b border-rule">
          {principles.map(([en, th]) => (
            <div key={en} className="grid gap-x-8 border-t border-rule py-4 sm:grid-cols-2">
              <dt className="text-xl font-bold">{en}</dt>
              <dd>{th}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-rule">
        <div className="wrap py-16 md:py-24">
          <h2 className="text-4xl md:text-6xl">เก่ง ดี และมีความสุข</h2>
          <p className="mt-5 max-w-2xl text-lg">
            คือเป้าหมายของเรา เราใช้สื่อที่จับต้องได้และเครื่องมือที่เหมาะสม ให้เด็กมีพัฒนาการที่รวดเร็วและยั่งยืน มีวุฒิภาวะ
            และพร้อมสำหรับการเรียนในระดับต่อไป
          </p>
        </div>
      </section>
    </main>
  );
}
