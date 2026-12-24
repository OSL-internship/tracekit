
"use client";

import { useState } from "react";

export default function NewJamMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const handleAction = (action) => {
    setIsOpen(false);
    console.log(`${action} selected`);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-full bg-[#c5ed32] px-5 py-3 text-sm font-bold text-[#171717] hover:bg-[#b5dc25]"
      >
        + New Jam
      </button>

      {isOpen && (
        <>
          {/* Invisible backdrop: dashboard remains visible */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Floating Popup */}
          <div className="absolute right-0 top-full z-50 mt-3 w-[410px] max-w-[calc(100vw-32px)] rounded-xl border border-[#deded7] bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.16)]">

            {/* Popup Header */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-extrabold tracking-tight text-[#171717]">
                tracekit<span className="text-[#a5cf25]">.</span>
              </h2>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-lg text-[#555] hover:text-black"
                  aria-label="Home"
                >
                  ⌂
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="text-xl text-[#555] hover:text-black"
                  aria-label="More options"
                >
                  ⋯
                </button>
              </div>
            </div>

            {/* Capture Screenshot */}
            <button
              onClick={() => handleAction("Capture Screenshot")}
              className="mb-2 flex w-full items-center justify-between rounded-xl border border-[#deded7] px-4 py-3.5 text-sm font-medium text-[#222] transition hover:bg-[#f7f7f4]"
            >
              <span className="flex items-center gap-3">
                <span className="text-lg">▣</span>
                Capture Screenshot
              </span>
              <span className="text-[#777]">⌄</span>
            </button>

            {/* Record Desktop */}
            <button
              onClick={() => handleAction("Record Desktop")}
              className="mb-2 flex w-full items-center justify-between rounded-xl border border-[#deded7] px-4 py-3.5 text-sm font-medium text-[#222] transition hover:bg-[#f7f7f4]"
            >
              <span className="flex items-center gap-3">
                <span className="text-lg">▣</span>
                Record Desktop
              </span>

              <span className="flex items-center gap-3">
                <span className="rounded-full bg-[#f0f1ed] px-3 py-1 text-xs text-[#777]">
                  Off
                </span>
                <span className="text-[#777]">⌄</span>
              </span>
            </button>

            {/* Create Recording Link */}
            <button
              onClick={() => handleAction("Create Recording Link")}
              className="flex w-full items-center justify-between rounded-xl border border-[#deded7] px-4 py-3.5 text-sm font-medium text-[#222] transition hover:bg-[#f7f7f4]"
            >
              <span className="flex items-center gap-3">
                <span className="text-lg">↗</span>
                Create Recording Link
              </span>
              <span className="text-[#888]">ⓘ</span>
            </button>

          </div>
        </>
      )}
    </div>
  );
}
