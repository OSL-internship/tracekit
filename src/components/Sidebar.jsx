
const menuItems = [
  { name: "All Jams", icon: "▦" },
  { name: "Recording Links", icon: "↗" },
  { name: "Folders", icon: "▤" },
];

export default function Sidebar() {
  return (
    <aside className="flex min-h-screen w-[240px] shrink-0 flex-col border-r border-[#e8e8e2] bg-white px-5 py-6">
      <a href="/dashboard" className="text-2xl font-bold tracking-tight text-[#171717]">
        tracekit<span className="text-[#a5cf25]">.</span>
      </a>

      <button className="mt-9 w-full rounded-lg bg-[#c5ed32] px-4 py-3 text-sm font-bold text-[#171717] hover:bg-[#b5dc25]">
        + New Jam
      </button>

      <nav className="mt-8 space-y-2">
        {menuItems.map((item) => (
          <a
            key={item.name}
            href="#"
            className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm ${
              item.name === "All Jams"
                ? "bg-[#f1f3e9] font-semibold text-[#171717]"
                : "text-[#666666] hover:bg-[#f5f5f0]"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {item.name}
          </a>
        ))}
      </nav>

      <div className="mt-auto border-t border-[#eeeeea] pt-5">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-[#666666] hover:bg-[#f5f5f0]">
          <span>⚙</span>
          Settings
        </button>
        <div className="mt-4 flex items-center gap-3 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e9efdc] text-sm font-bold">
            A
          </div>
          <div>
            <p className="text-sm font-semibold text-[#222222]">Anjali</p>
            <p className="text-xs text-[#888888]">Free plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}