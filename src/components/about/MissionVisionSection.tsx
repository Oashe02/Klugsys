import React from "react";
import FadeInOnScroll from "@/components/aboutdummy/FadeInScroll"; // adjust path as needed

const MissionVisionSection: React.FC = () => {
  return (
    <section className="w-full bg-[#0B0F1C] bg-gradient-to-br from-[#0B0F1C] to-[#1a1f2e] py-16 px-4 sm:px-8 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-16 text-white">
          Our <span className="text-purple-500">Mission</span> & <span className="text-purple-500">Vision</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Mission Card */}
          <FadeInOnScroll>
            <div className="h-full min-h-[300px] flex flex-col justify-between rounded-2xl bg-white/5 backdrop-blur-md p-8 shadow-xl border border-white/10 ring-1 ring-white/5 transition hover:scale-[1.02]">
              <h3 className="text-2xl font-semibold mb-4 text-white">• Mission</h3>
              <p className="text-white/90 text-base sm:text-lg leading-relaxed">
                Empower businesses—from ambitious startups to global enterprises—with secure, intelligent,
                and transformative technology solutions. We build truly autonomous AI agents, robust custom
                software, and immersive experiences that drive unprecedented efficiency, spark innovation,
                and deliver measurable competitive advantages.
              </p>
            </div>
          </FadeInOnScroll>

          {/* Vision Card */}
          <FadeInOnScroll delay={300}>
            <div className="h-full min-h-[300px] flex flex-col justify-between rounded-2xl bg-white/5 backdrop-blur-md p-8 shadow-xl border border-white/10 ring-1 ring-white/5 transition hover:scale-[1.02]">
              <h3 className="text-2xl font-semibold mb-4 text-white">• Vision</h3>
              <p className="text-white/90 text-base sm:text-lg leading-relaxed">
                To be the most trusted, impactful partner for organizations navigating the new era of AI-driven
                and immersive digital transformation. We aim to lead the way in the evolution of “agentic”
                technology systems, where AI agents work in concert with humans to redefine what is possible.
              </p>
            </div>
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;
