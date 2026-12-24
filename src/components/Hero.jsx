export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#fafaf8] px-6 pt-20 md:px-12 md:pt-28">

      <div className="mx-auto max-w-[1100px] text-center">

        <p className="mb-7 text-xs font-bold uppercase tracking-[3px] text-[#777777]">
          THE BUG REPORTING TOOL FOR DEVELOPERS
        </p>

        <h1 className="text-5xl font-bold leading-[1.08] tracking-[-3px] text-[#171717] sm:text-6xl md:text-7xl lg:text-[88px]">
          Bugs happen.
          <br />
          <span className="relative inline-block">
            Capture
            <span className="absolute -bottom-1 left-0 -z-0 h-3 w-full -rotate-1 rounded-full bg-[#c5ed32] md:h-5" />
          </span>{" "}
          the context.
        </h1>

        <p className="mx-auto mt-8 max-w-[620px] text-base leading-7 text-[#666666] md:text-lg">
          Record bugs, capture screenshots, and automatically collect
          technical details. Give your team everything they need to
          understand and fix issues faster.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="/dashboard"
            className="rounded-full bg-[#c5ed32] px-8 py-4 text-sm font-bold text-[#171717] transition hover:bg-[#b5dc25]"
          >
            Get started free →
          </a>

          <a
            href="#features"
            className="rounded-full border border-[#d7d7d1] px-8 py-4 text-sm font-semibold text-[#171717] transition hover:bg-[#f0f0eb]"
          >
            Explore TraceKit
          </a>
        </div>

        <p className="mt-5 text-xs text-[#888888]">
          Free to get started · Built for modern development teams
        </p>

      </div>

      {/* Product Preview */}
      {/* <div className="relative mx-auto mt-20 max-w-[1050px]">

        <div className="rounded-t-[24px] border border-[#deded7] bg-white p-3 shadow-[0_20px_80px_rgba(0,0,0,0.10)] md:p-5">

          <div className="flex items-center gap-2 border-b border-[#eeeeea] px-3 pb-4">
            <span className="h-3 w-3 rounded-full bg-[#ff6b64]" />
            <span className="h-3 w-3 rounded-full bg-[#ffc34d]" />
            <span className="h-3 w-3 rounded-full bg-[#55c78b]" />

            <div className="mx-auto rounded-md bg-[#f3f3ef] px-16 py-2 text-xs text-[#888888]">
              app.tracekit.dev
            </div>
          </div>

          <div className="grid min-h-[360px] grid-cols-1 md:grid-cols-[190px_1fr]">

            <aside className="hidden border-r border-[#eeeeea] p-5 md:block">
              <p className="text-lg font-bold text-[#171717]">
                tracekit.
              </p>

              <div className="mt-9 space-y-5 text-sm text-[#777777]">
                <p className="font-semibold text-[#171717]">All Jams</p>
                <p>Recording Links</p>
                <p>Folders</p>
              </div>
            </aside>

            <div className="p-5 md:p-8">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#171717]">
                  Recent captures
                </h3>
                <span className="rounded-full bg-[#c5ed32] px-4 py-2 text-xs font-bold text-[#171717]">
                  + New Jam
                </span>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#e9e9e3] p-4">
                  <div className="h-28 rounded-lg bg-[#e9efdc] p-4">
                    <div className="h-3 w-2/3 rounded bg-[#cbd9ae]" />
                    <div className="mt-3 h-3 w-full rounded bg-white/80" />
                    <div className="mt-2 h-3 w-4/5 rounded bg-white/80" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-[#222222]">
                    Login page issue
                  </p>
                  <p className="mt-1 text-xs text-[#888888]">
                    Screenshot · 2 minutes ago
                  </p>
                </div>

                <div className="rounded-xl border border-[#e9e9e3] p-4">
                  <div className="flex h-28 items-center justify-center rounded-lg bg-[#f0f0ec]">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c5ed32] text-xl">
                      ▶
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-[#222222]">
                    Checkout flow bug
                  </p>
                  <p className="mt-1 text-xs text-[#888888]">
                    Recording · 10 minutes ago
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-[#f5f5f0] p-4">
                <p className="text-xs font-bold text-[#333333]">
                  Technical context attached
                </p>
                <p className="mt-2 text-xs text-[#888888]">
                  Console logs · Network requests · Browser information
                </p>
              </div>
            </div>

          </div>
        </div>

      </div> */}

    </section>
  );
}