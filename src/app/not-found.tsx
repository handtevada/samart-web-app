import Link from "next/link";
import PageHead from "@/components/PageHead";

export default function NotFound() {
  return (
    <main>
      <PageHead
        title="ไม่พบหน้านี้"
        kid={{
          cm: 87,
          heads: 3.8,
          hair: "topknot",
          top: "#ffcd43",
          bottom: "#d8483e",
          pose: "measure",
        }}
      >
        หน้านี้อาจถูกย้ายหรือลบออกไปแล้ว
      </PageHead>
      <div className="wrap py-14">
        <Link href="/" className="btn btn-solid">
          กลับหน้าแรก
        </Link>
      </div>
    </main>
  );
}
