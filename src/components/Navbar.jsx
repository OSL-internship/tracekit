"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-[#fafaf8]">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-12 lg:px-[100px]">

        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-[#171717]">
          tracekit<span className="text-[#b8e600]">.</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-9 text-sm font-medium text-[#333333] md:flex">
          <Link href="#features" className="transition hover:text-[#8da900]">
            Product
          </Link>
          <Link href="#pricing" className="transition hover:text-[#8da900]">
            Pricing
          </Link>
          <Link href="#docs" className="transition hover:text-[#8da900]">
            Docs
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <Link
            href="/login"
            className="hidden text-sm font-semibold text-[#171717] transition hover:text-[#8da900] sm:block"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="rounded-full bg-[#c5ed32] px-5 py-3 text-sm font-bold text-[#171717] transition hover:bg-[#b5dc25]"
          >
            Get started
          </Link>
        </div>

      </div>
    </nav>
  );
}