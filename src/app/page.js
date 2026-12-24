import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafaf8]">
      <Navbar />
      <Hero/>
    {/* <Features/> */}
    </main>
  );
}