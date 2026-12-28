"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

export default function JamDetails({ params }) {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Info");

  const [jam, setJam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJam = async () => {
      try {
        const response = await fetch(`/api/jams/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch Jam");
        }

        setJam(data.jam);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchJam();
    }
  }, [id]);

  if (loading) {
    return <p>Loading Jam details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!jam) {
    return <p>Jam not found.</p>;
  }

  return (
    <main className="min-h-screen bg-[#fafaf8] p-8">
      <a href="/dashboard" className="text-sm text-[#777777] hover:text-black">
        ← Back to All Jams
      </a>

      <div className="mt-8">
        <h1 className="text-2xl font-bold text-[#171717]">{jam.title}</h1> 
        <div className="mt-7 grid items-start gap-6 lg:grid-cols-[minmax(0,680px)_minmax(0,1fr)]">
          {/* Video Preview */}
          <section>
            <div className="flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-[#e5e5df] bg-[#eaeae5]">
              {jam.mediaUrl ? (
                jam.type === "recording" ? (
                  <video
                    src={
                      jam.mediaUrl.startsWith("/")
                        ? `${window.location.origin}${jam.mediaUrl}`
                        : jam.mediaUrl
                    }
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <img
                    src={
                      jam.mediaUrl.startsWith("/")
                        ? `${window.location.origin}${jam.mediaUrl}`
                        : jam.mediaUrl
                    }
                    alt={jam.title}
                    className="h-full w-full object-contain"
                  />
                )
              ) : (
                <p className="text-sm text-[#777777]">
                  Media preview not available.
                </p>
              )}
            </div>
          </section>

          {/* Information Panel */}
          <aside className="min-w-0 rounded-xl border border-[#e5e5df] bg-white p-5">
            {/* Tabs */}
            <div className="flex items-center gap-5 overflow-x-auto border-b border-[#eeeeea] text-sm">
              {["Info", "Console", "Network", "Actions"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`shrink-0 border-b-2 pb-4 ${
                    activeTab === tab
                      ? "border-[#a5cf25] font-semibold text-[#171717]"
                      : "border-transparent text-[#777777]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="mt-5 text-sm">
              {activeTab === "Info" && (
                <div className="space-y-5">
                  <div>
                    <p className="text-[#999999]">Browser</p>
                    <p className="mt-1 font-medium">
                      {jam.environment?.browser || "Not available"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[#999999]">Device</p>
                    <p className="mt-1 font-medium">
                      {jam.environment?.device || "Not available"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[#999999]">Operating System</p>
                    <p className="mt-1 font-medium">
                      {jam.environment?.operatingSystem || "Not available"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[#999999]">Page URL</p>
                    <p className="mt-1 font-medium break-all">
                      {jam.environment?.url || "Not available"}
                    </p>
                  </div>
                </div>
              )}
              {activeTab === "Console" && (
                <div className="space-y-3">
                  {jam.consoleLogs?.length > 0 ? (
                    jam.consoleLogs.map((log, index) => (
                      <div
                        key={index}
                        className="rounded-lg border border-[#eeeeea] p-3"
                      >
                        <p className="font-semibold text-red-600">
                          {log.level || "log"}
                        </p>
                        <p className="mt-1 break-words text-[#555555]">
                          {log.message}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-[#888888]">No console logs available.</p>
                  )}
                </div>
              )}

              {activeTab === "Network" && (
                <div className="space-y-3">
                  {jam.networkRequests?.length > 0 ? (
                    jam.networkRequests.map((request, index) => (
                      <div
                        key={index}
                        className="rounded-lg border border-[#eeeeea] p-3"
                      >
                        <p className="font-medium break-all">{request.url}</p>
                        <p className="mt-1 text-[#777777]">
                          {request.method} · Status: {request.status ?? "N/A"} ·
                          Duration: {request.duration ?? "N/A"} ms
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-[#888888]">
                      No network requests available.
                    </p>
                  )}
                </div>
              )}

              {activeTab === "Actions" && (
                <div className="space-y-3">
                  {jam.actions?.length > 0 ? (
                    jam.actions.map((item, index) => (
                      <div
                        key={index}
                        className="rounded-lg border border-[#eeeeea] p-3"
                      >
                        <p className="font-medium">{item.action}</p>
                        <p className="mt-1 text-xs text-[#888888]">
                          {item.timestamp
                            ? new Date(item.timestamp).toLocaleString()
                            : "Time not available"}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-[#888888]">No actions available.</p>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
