"use client";

import React from "react";

const FoundersCallPage = () => {
  return (
    <section className="min-h-screen bg-[#0e0e14] text-white px-6 py-16 sm:px-8 md:px-16">
      <div className="max-w-3xl mx-auto bg-gradient-to-br from-[#181c2a]/80 to-[#23243a]/80 border border-purple-700/40 backdrop-blur-lg rounded-2xl shadow-xl p-8 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-purple-500 mb-6">
          What to Expect from a Founder’s Call
        </h1>

        <p className="text-gray-300 mb-4">
          Scheduling a call with us means you’ll get:
        </p>

        <ul className="space-y-4 text-gray-300 list-none">
          <li className="text-base leading-relaxed">
            • A no-obligation, high-level discussion of your unique business challenges and goals.
            We’ll listen to what you need and identify potential AI, software, or immersive tech
            solutions that could benefit you.
          </li>
          <li className="text-base leading-relaxed">
            •Insights into how our expertise can create measurable value for your specific use case,
            drawing on similar projects we’ve done and current industry best practices.
          </li>
          <li className="text-base leading-relaxed">
            • An overview of our proven methodology (the KLUGSYS Playbook) and how we ensure
            successful project outcomes, from planning through deployment.
          </li>
          <li className="text-base leading-relaxed">
            • Direct access to KLUGSYS leadership – Get guidance and visionary ideas straight
            from the people driving our innovation. We’re hands-on and passionate about solving
            tough problems with technology.
          </li>
        </ul>

        <p className="text-gray-300 mt-6">
          We look forward to exploring possibilities with you. Let’s build the future together
        </p>
      </div>
    </section>
  );
};

export default FoundersCallPage;
