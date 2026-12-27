"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <main className="wrap py-20 md:py-32">
      <h1 className="text-4xl md:text-5xl">หน้านี้เปิดไม่สำเร็จ</h1>
      <p className="mt-4 text-lg">ระบบขัดข้องชั่วคราว ขออภัยในความไม่สะดวก ลองโหลดใหม่อีกครั้ง</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn-solid cursor-pointer">
          ลองใหม่
        </button>
        <Link href="/" className="btn btn-line">
          กลับหน้าแรก
        </Link>
      </div>
    </main>
  );
}
