"use client";

import { useEffect } from "react";
import { looped } from "@/lib/font";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="th">
      <body className={`${looped.variable} font-sans antialiased`}>
        <main className="wrap py-20 md:py-32">
          <h1 className="text-4xl md:text-5xl">เว็บไซต์เปิดไม่สำเร็จ</h1>
          <p className="mt-4 text-lg">ขออภัยในความไม่สะดวก ลองโหลดใหม่อีกครั้ง</p>
          <button
            type="button"
            onClick={() => reset()}
            className="btn btn-solid mt-8 cursor-pointer"
          >
            ลองใหม่
          </button>
        </main>
      </body>
    </html>
  );
}
