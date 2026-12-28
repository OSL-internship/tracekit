"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import NewJamPopup from "@/components/NewJamPopup";
import Sidebar from "@/components/Sidebar";
import LogoutButton from "@/components/LogoutButton";

export default function Dashboard() {
    const [jams, setJams] = useState([]);
    const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchJams = async () => {
    try {
      const response = await fetch("/api/jams");
      const data = await response.json();
      console.log("All Jams:", data.jams);
      if (data.success) {
        setJams(data.jams);
      }
    } catch (error) {
      console.error("Error fetching Jams:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchJams();
}, []);

  return (
    <main className="flex min-h-screen bg-[#fafaf8]">
      <Sidebar />

      <section className="min-w-0 flex-1 px-10 py-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#171717]">
              All Jams
            </h1>
            <p className="mt-1 text-sm text-[#888888]">
              Manage and track all your captured issues.
            </p>
          </div>

         <div className="flex items-center gap-4">
          <NewJamPopup />
          <LogoutButton/>
          </div>
        </header>

        {/* Search and Filter */}
        <div className="mt-9 flex items-center justify-between gap-4">
          <input
            type="text"
            placeholder="Search jams..."
            className="w-full max-w-sm rounded-lg border border-[#e5e5df] bg-white px-4 py-3 text-sm outline-none focus:border-[#a5cf25]"
          />

          <button className="rounded-lg border border-[#e5e5df] bg-white px-4 py-3 text-sm text-[#555555]">
            Filter
          </button>
        </div>

       

{/* Jam Cards */}
<div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
  {loading ? (
    <p>Loading Jams...</p>
  ) : jams.length === 0 ? (
    <p>No Jams found. Create your first Jam!</p>
  ) : (
    jams.map((jam) => (
      <Link
        key={jam._id}
        href={`/jam/${jam._id}`}
        className="group cursor-pointer"
      >
        {/* Media Preview */}
        <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-[#e8e8e2] bg-[#eaeae5] transition group-hover:shadow-md">

          {jam.mediaUrl && jam.type === "recording" ? (
            <video
              src={jam.mediaUrl}
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          ) : jam.mediaUrl && jam.type === "screenshot" ? (
    <> <p className="text-xs text-red-500">
  Type: {jam.type} | URL: {jam.mediaUrl}
</p>
            <img
              src={jam.mediaUrl}
              alt={jam.title}
              className="h-full w-full object-cover"
            />
          </>) : (
            <span className="text-sm text-gray-500">
              No preview available
            </span>
          )}

          {jam.type === "recording" && (
            <div className="absolute flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-xl text-[#171717] shadow">
              ▶
            </div>
          )}

          <span className="absolute bottom-3 left-3 rounded bg-black/70 px-2 py-1 text-xs text-white">
            {jam.type}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3 text-sm font-semibold text-[#222222]">
          {jam.title}
        </h3>

        <p className="mt-1 text-xs text-[#888888]">
          {new Date(jam.createdAt).toLocaleDateString()}
        </p>
      </Link>
    ))
  )}
</div>


        <p className="mt-4 text-xs text-[#999999]">
          Showing {jams.length} sample Jams
        </p>
      </section>
    </main>
  );
}