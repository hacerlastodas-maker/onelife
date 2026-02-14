import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { SocialProof } from "@/components/sections/SocialProof";

import { Team } from "@/components/sections/Team";
import { VideoSection } from "@/components/sections/VideoSection";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-slate-900 selection:bg-[#169FD3] selection:text-white">
      <Hero />
      <VideoSection />
      <Philosophy />
      <Services />
      <Team />
      <Testimonials />
      <SocialProof />
    </main>
  );
}
