import { useState } from "react";
export default function Popup() {

    const [screenshot, setScreenshot] = useState(null);
const [loading, setLoading] = useState(false);

const captureScreenshot = async () => {
  try {
    setLoading(true);

    const image = await chrome.tabs.captureVisibleTab({
      format: "png",
    });

    setScreenshot(image);
  } catch (error) {
    console.error("Screenshot capture failed:", error);
  } finally {
    setLoading(false);
  }
};


  const handleAction = (action) => {
    console.log(`${action} selected`);
  };

  return (
    <div className="w-[410px] bg-white p-4">

      {/* Popup Header */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-extrabold tracking-tight text-[#171717]">
          tracekit<span className="text-[#a5cf25]">.</span>
        </h2>

        <div className="flex items-center gap-4">
          <button
            onClick={() => handleAction("Home")}
            className="text-lg text-[#555] hover:text-black"
            aria-label="Home"
          >
            ⌂
          </button>

          <button
            onClick={() => handleAction("More options")}
            className="text-xl text-[#555] hover:text-black"
            aria-label="More options"
          >
            ⋯
          </button>
        </div>
      </div>

      {/* Capture Screenshot */}
      <button
        onClick={captureScreenshot}
        disabled={loading}
        className="mb-2 flex w-full items-center justify-between rounded-xl border border-[#deded7] px-4 py-3.5 text-sm font-medium text-[#222] transition hover:bg-[#f7f7f4]"
      >
        <span className="flex items-center gap-3">
          <span className="text-lg">▣</span>
         {loading?"Capturing...":"Capture Screenshot"}
        </span>
        <span className="text-[#777]">⌄</span>
      </button>

{screenshot && (
  <div className="mt-4">
    <p className="mb-2 text-sm font-semibold text-[#222]">
      Screenshot Preview
    </p>

    <img
      src={screenshot}
      alt="Captured screenshot"
      className="w-full rounded-lg border border-[#deded7]"
    />

    <button
      onClick={() => setScreenshot(null)}
      className="mt-2 text-sm text-red-600 hover:underline"
    >
      Remove Screenshot
    </button>
  </div>
)}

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
  );
}
