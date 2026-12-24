const features = [
  {
    number: "01",
    title: "Capture screenshots",
    description:
      "Capture any bug or visual issue instantly and share exactly what went wrong.",
    icon: "◫",
  },
  {
    number: "02",
    title: "Record your screen",
    description:
      "Record browser interactions and turn confusing issues into easy-to-follow recordings.",
    icon: "▶",
  },
  {
    number: "03",
    title: "Get technical context",
    description:
      "Automatically collect console logs, network requests and browser information with your captures.",
    icon: "⌘",
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 lg:px-[100px]">

      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[3px] text-[#829b19]">
          EVERYTHING IN ONE PLACE
        </p>

        <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-[#171717] md:text-5xl">
          Capture the moment.
          <br />
          Share the full story.
        </h2>

        <p className="mt-5 text-base leading-7 text-[#666666]">
          Give your team everything they need to understand,
          reproduce and fix bugs without endless back-and-forth.
        </p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.number}
            className="rounded-3xl border border-[#e8e8e2] bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eff6d9] text-2xl text-[#779411]">
                {feature.icon}
              </span>

              <span className="text-sm font-semibold text-[#aaaaaa]">
                {feature.number}
              </span>
            </div>

            <h3 className="mt-9 text-xl font-bold text-[#171717]">
              {feature.title}
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#777777]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}