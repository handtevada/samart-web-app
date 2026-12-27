"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { external, site } from "@/lib/site";

const links = [
  { href: "/", label: "หน้าแรก" },
  { href: "/services", label: "บริการ" },
  { href: "/about", label: "เกี่ยวกับเรา" },
  { href: site.facebook, label: "โปรโมชั่น" },
  { href: "/careers", label: "ร่วมงานกับเรา" },
  { href: "/contact", label: "ติดต่อ" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const items = links.map(({ href, label }) => {
    const current = pathname === href;
    return (
      <Link
        key={href}
        href={href}
        onClick={() => setOpen(false)}
        aria-current={current ? "page" : undefined}
        className={`border-b-[3px] py-2 hover:border-orange lg:py-1 ${
          current ? "border-orange font-semibold" : "border-transparent"
        }`}
        {...(href.startsWith("http") ? external : {})}
      >
        {label}
      </Link>
    );
  });

  return (
    <header className="bg-white">
      <div className="wrap flex items-center justify-between gap-6 py-4">
        <Link href="/" className="leading-tight">
          <span className="block text-lg font-bold md:text-xl">สามารถเอ็ดดูแคร์</span>
          <span className="block text-xs text-ink-soft md:text-sm">Samart Edu-Care Nursery</span>
        </Link>

        <nav className="hidden gap-7 lg:flex" aria-label="เมนูหลัก">
          {items}
        </nav>

        <div className="flex items-center gap-4">
          <a href={site.phoneHref} className="link whitespace-nowrap max-sm:text-sm">
            {site.phone}
          </a>
          <button
            type="button"
            className="rounded-md border-2 border-ink px-3 py-1 font-semibold lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? "ปิด" : "เมนู"}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="เมนูหลัก"
          className="wrap flex flex-col items-start pb-5 text-lg lg:hidden"
        >
          {items}
        </nav>
      )}
    </header>
  );
}
