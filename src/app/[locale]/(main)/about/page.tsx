"use client"
import { GlowingEffect } from "@/components/services/ui/glowing-effect";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

export default function About() {
  return (
    <>
<section className="bg-[#1A1A1C]">
    <section className=" text-white relative overflow-hidden py-16 px-6">
      {/* Right Image Absolutely Positioned */}
      <div className="hidden lg:block absolute top-0 right-0 h-full w-[520px]">
        <div className="relative h-full w-full">
          <Image
            src="/about-hero.png"
            alt="AI Graphic"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Text Content */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-12">
        <div className="w-full lg:w-1/2 space-y-6 text-left z-10">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Pioneering the Future of Enterprise
          </h1>
          <h2 className="text-2xl md:text-3xl text-purple-300 font-semibold">
            AI & Digital Innovation – The <br /> KLUGSYS Story
          </h2>

          <div className="space-y-4 text-base md:text-lg">
            <div>
              <p className="font-semibold">Introduction:</p>
              <p>
                KLUGSYS was founded by visionary technologists and business
                strategists with a single mission: to unlock the true potential
                of intelligent automation and immersive digital solutions for
                enterprises. We are more than developers – we are your partners in
                transformation.
              </p>
            </div>

            <div>
              <p className="font-semibold capitalize">Transformation</p>
              <p>
                Guided by a philosophy that prioritizes measurable impact, ethical
                innovation, and unwavering collaboration, we work alongside our
                clients to drive meaningful change across every technological
                frontier. Here’s who we are and what we stand for:
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>



    {/* Mission & Vision Section - Redesigned */}
    <section className="text-white px-4 sm:px-6 py-16">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 items-start">
        {/* Left: Card with Mission & Vision */}
        <div className="flex-1 min-w-0 flex flex-col gap-6">
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">Our <span className="text-purple-400">Mission</span>  &<br /> <span className="text-purple-400">Vision</span></h1>
          <div className="bg-[#323232] rounded-2xl p-6 sm:p-10 shadow-lg flex flex-col gap-8 w-full">
            {/* Mission */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24" className="text-gray-200"><path d="M12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10s10-4.48 10-10C22 6.48 17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-4.41 3.59-8 8-8s8 3.59 8 8c0 4.41-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" fill="currentColor"/></svg>
                <span className="text-xl font-semibold">Mission:</span>
              </div>
              <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
                Empower businesses—from ambitious startups to global enterprises—with secure, intelligent, and transformative technology solutions. We build truly autonomous AI agents, robust custom software, and immersive experiences that drive unprecedented efficiency, spark innovation, and deliver measurable competitive advantages.
              </p>
            </div>
            {/* Vision */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24" className="text-gray-200"><path d="M12 2C6.48 2 2 6.48 2 12c0 5.52 4.48 10 10 10s10-4.48 10-10C22 6.48 17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-4.41 3.59-8 8-8s8 3.59 8 8c0 4.41-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" fill="currentColor"/></svg>
                <span className="text-xl font-semibold">Vision:</span>
              </div>
              <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
                To be the most trusted, impactful partner for organizations navigating the new era of AI-driven and immersive digital transformation. We aim to lead the way in the evolution of “agentic” technology systems, where AI agents work in concert with humans to redefine what is possible.
              </p>
            </div>
          </div>
        </div>
        {/* Right: Images stacked */}
        <div className="flex flex-col gap-6 items-center w-full lg:w-auto mt-8 lg:mt-0">
          {/* Top image  */}
          {/* <div className="w-74 h-64 sm:w-80 sm:h-80 overflow-hidden shadow-xl  flex items-center justify-center">
            <Image
              src="/vision.png"
              alt="Mission Vision Circle"
              width={320}
              height={320}
              className="object-cover  w-full h-full"
            />
          </div> */}
          {/* Bottom image (chip) */}
          <div className="w-48 h-36 sm:w-64 sm:h-48 rounded-2xl -ml-20 overflow-hidden shadow-xl  flex items-center justify-center">
            <Image
              src="/mission.png"
              alt="AI Chip"
              width={256}
              height={192}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>

    {/* Core Values Section */}
    <section className=" text-white py-16 px-4 sm:px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 sm:mb-14 md:mb-16">Core <span className="text-purple-400">Values</span> </h1>
        <div className="flex flex-col gap-16 sm:gap-20">
          {/* 1st Value */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 lg:gap-16">
            <div className="flex-1 w-full">
              <div className="flex items-center mb-2">
                <span className="text-2xl sm:text-3xl font-bold text-purple-400 mr-2">1 |</span>
                <span className="text-xl sm:text-2xl md:text-3xl font-bold">Outcome-Obsessed</span>
              </div>
              <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl">
                We measure success by the real, quantifiable business results we deliver to clients. ROI is our North Star, and every project begins with understanding how it will create value.
              </p>
            </div>
            <div className="flex-1 w-full flex justify-center mt-6 md:mt-0">
              <Image src="/core1.png" alt="Outcome Obsessed" width={340} height={220} className="rounded-xl shadow-lg object-cover bg-white/5 w-108 h-72 sm:w-[32.4rem] sm:h-40 md:w-[36rem] md:h-48" />
            </div>
          </div>
          {/* 2nd Value */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-10 lg:gap-16">
            <div className="flex-1 w-full">
              <div className="flex items-center mb-2">
                <span className="text-2xl sm:text-3xl font-bold text-purple-400 mr-2">2 |</span>
                <span className="text-xl sm:text-2xl md:text-3xl font-bold">Integrity & Ethics</span>
              </div>
              <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl">
                Data privacy, security, and algorithmic fairness are non-negotiable. Every solution is built with ethical standards and compliance from day one, ensuring a technology that customers and stakeholders can trust.
              </p>
            </div>
            <div className="flex-1 w-full flex justify-center mt-6 md:mt-0">
              <Image src="/core2.png" alt="Integrity & Ethics" width={240} height={220} className="rounded-xl shadow-lg object-cover bg-white/5 w-108 h-72 sm:w-[32.4rem] sm:h-40 md:w-[36rem] md:h-48" />
            </div>
          </div>
          {/* 3rd Value */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 lg:gap-16">
            <div className="flex-1 w-full">
              <div className="flex items-center mb-2">
                <span className="text-2xl sm:text-3xl font-bold text-purple-400 mr-2">3 |</span>
                <span className="text-xl sm:text-2xl md:text-3xl font-bold">Elite Expertise</span>
              </div>
              <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl">
                We blend academic rigor with pragmatic execution. Our team includes elite members and industry veterans in AI, software engineering, and immersive tech, all working together to solve hard problems in innovative ways.
              </p>
            </div>
            <div className="flex-1 w-full flex justify-center mt-6 md:mt-0">
              <Image src="/core3.png" alt="Elite Expertise" width={240} height={220} className="rounded-xl shadow-lg object-cover bg-white/5 w-108 h-72 sm:w-[32.4rem] sm:h-40 md:w-[36rem] md:h-48" />
            </div>
          </div>
          {/* 4th Value */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-10 lg:gap-16">
            <div className="flex-1 w-full">
              <div className="flex items-center mb-2">
                <span className="text-2xl sm:text-3xl font-bold text-purple-400 mr-2">4 |</span>
                <span className="text-xl sm:text-2xl md:text-3xl font-bold">Transparent Collaboration</span>
              </div>
              <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl">
                We follow a clear, step-by-step Digital Transformation Playbook that gives clients visibility and input at every stage. From the initial concept through deployment, we foster open communication and true partnership.
              </p>
            </div>
            <div className="flex-1 w-full flex justify-center mt-6 md:mt-0">
              <Image src="/core4.png" alt="Transparent Collaboration" width={240} height={220} className="rounded-xl shadow-lg object-cover bg-white/5 w-108 h-72 sm:w-[32.4rem] sm:h-40 md:w-[36rem] md:h-48" />
            </div>
          </div>
          {/* 5th Value */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 lg:gap-16">
            <div className="flex-1 w-full">
              <div className="flex items-center mb-2">
                <span className="text-2xl sm:text-3xl font-bold text-purple-400 mr-2">5 |</span>
                <span className="text-xl sm:text-2xl md:text-3xl font-bold">Continuous Innovation</span>
              </div>
              <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-xl">
                Technology never stands still, and neither do we. We stay at the cutting edge of AI advancements, emerging software architectures, and XR (extended reality) technologies to keep our clients ahead of the curve.
              </p>
            </div>
            <div className="flex-1 w-full flex justify-center mt-6 md:mt-0">
              <Image src="/core5.png" alt="Continuous Innovation" width={240} height={220} className="rounded-xl shadow-lg object-cover bg-white/5 w-108 h-72 sm:w-[32.4rem] sm:h-40 md:w-[36rem] md:h-48" />
            </div>
          </div>
        </div>
      </div>
    </section>
    
    {/* Leadership Team Section */}
    <section className=" text-white py-20 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <div className="text-md text-gray-400 mb-2">Team</div>
        <h2 className="text-3xl sm:text-5xl font-bold mb-6">Leadership <span className="text-purple-400">Team</span> </h2>
        <p className="text-gray-300 text-base sm:text-lg max-w-3xl mx-auto mb-12">
          When you partner with KLUGSYS, you get direct access to the leaders driving our vision. Our founders and leadership team have decades of combined experience in AI research, enterprise software, and business strategy.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 min-h-[480px]">
          {/* Founder 1 */}
          <div className="flex flex-col items-center py-4 px-2 h-full justify-end">
            <img src="/founder1.png" alt="Founder 1" className="w-36 h-46 object-cover mb-4" />
            <div className="text-2xl sm:text-3xl font-bold text-white text-center mb-1">Founder 1 Name</div>
            <div className="text-lg sm:text-xl text-gray-300 font-light text-center mb-4">CEO</div>
            <div className="flex gap-4 mt-2 text-white justify-center">
              <a href="#" aria-label="WhatsApp" className="hover:text-green-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaWhatsapp /></a>
              <a href="#" aria-label="Instagram" className="hover:text-pink-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaInstagram /></a>
              <a href="#" aria-label="Facebook" className="hover:text-blue-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaFacebookF /></a>
            </div>
          </div>
          {/* Founder 2 */}
          <div className="flex flex-col items-center py-4 px-2 h-full justify-end">
            <img src="/founder2.png" alt="Founder 2" className="w-36 h-46 object-cover mb-4" />
            <div className="text-2xl sm:text-3xl font-bold text-white text-center mb-1">Founder 2 Name</div>
            <div className="text-lg sm:text-xl text-gray-300 font-light text-center mb-4">COO</div>
            <div className="flex gap-4 mt-2 text-white justify-center">
              <a href="#" aria-label="WhatsApp" className="hover:text-green-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaWhatsapp /></a>
              <a href="#" aria-label="Instagram" className="hover:text-pink-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaInstagram /></a>
              <a href="#" aria-label="Facebook" className="hover:text-blue-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaFacebookF /></a>
            </div>
          </div>
          {/* Founder 3 */}
          <div className="flex flex-col items-center py-4 px-2 h-full justify-end">
            <img src="/founder3.png" alt="Founder 3" className="w-36 h-46 object-cover mb-4" />
            <div className="text-2xl sm:text-3xl font-bold text-white text-center mb-1">Founder 3 Name</div>
            <div className="text-lg sm:text-xl text-gray-300 font-light text-center mb-4">CIO</div>
            <div className="flex gap-4 mt-2 text-white justify-center">
              <a href="#" aria-label="WhatsApp" className="hover:text-green-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaWhatsapp /></a>
              <a href="#" aria-label="Instagram" className="hover:text-pink-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaInstagram /></a>
              <a href="#" aria-label="Facebook" className="hover:text-blue-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaFacebookF /></a>
            </div>
          </div>
          {/* Founder 4 */}
          <div className="flex flex-col items-center py-4 px-2 h-full justify-end">
            <img src="/founder1.png" alt="Founder 4" className="w-36 h-46 object-cover mb-4" />
            <div className="text-2xl sm:text-3xl font-bold text-white text-center mb-1">Founder 4 Name</div>
            <div className="text-lg sm:text-xl text-gray-300 font-light text-center mb-4">CTO</div>
            <div className="flex gap-4 mt-2 text-white justify-center">
              <a href="#" aria-label="WhatsApp" className="hover:text-green-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaWhatsapp /></a>
              <a href="#" aria-label="Instagram" className="hover:text-pink-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaInstagram /></a>
              <a href="#" aria-label="Facebook" className="hover:text-blue-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaFacebookF /></a>
            </div>
          </div>
          {/* Founder 5 */}
          <div className="flex flex-col items-center py-4 px-2 h-full justify-end">
            <img src="/founder2.png" alt="Founder 5" className="w-36 h-46 object-cover mb-4" />
            <div className="text-2xl sm:text-3xl font-bold text-white text-center mb-1">Founder 5 Name</div>
            <div className="text-lg sm:text-xl text-gray-300 font-light text-center mb-4">CRO</div>
            <div className="flex gap-4 mt-2 text-white justify-center">
              <a href="#" aria-label="WhatsApp" className="hover:text-green-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaWhatsapp /></a>
              <a href="#" aria-label="Instagram" className="hover:text-pink-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaInstagram /></a>
              <a href="#" aria-label="Facebook" className="hover:text-blue-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaFacebookF /></a>
            </div>
          </div>
          {/* Founder 6 */}
          <div className="flex flex-col items-center py-4 px-2 h-full justify-end">
            <img src="/founder3.png" alt="Founder 6" className="w-36 h-46 object-cover mb-4" />
            <div className="text-2xl sm:text-3xl font-bold text-white text-center mb-1">Founder 6 Name</div>
            <div className="text-lg sm:text-xl text-gray-300 font-light text-center mb-4">CSO</div>
            <div className="flex gap-4 mt-2 text-white justify-center">
              <a href="#" aria-label="WhatsApp" className="hover:text-green-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaWhatsapp /></a>
              <a href="#" aria-label="Instagram" className="hover:text-pink-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaInstagram /></a>
              <a href="#" aria-label="Facebook" className="hover:text-blue-400 transition flex items-center justify-center rounded-full border border-white p-1 text-xl" style={{width: '40px', height: '40px'}}><FaFacebookF /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* KLUGSYS Playbook Section */}
    <section className="text-white py-20 px-4 sm:px-8 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-bold mb-6 text-left">Our Proven Methodology – <span className="text-purple-400">The KLUGSYS</span> Digital Transformation Playbook</h2>
        <p className="text-gray-300 text-base sm:text-lg max-w-4xl mb-12 text-left">
          We believe that successful innovation requires a structured yet flexible approach. Our proprietary Digital Transformation Playbook guides every project, ensuring transparency, efficiency, and a clear line of sight to your strategic goals – whether we’re developing an AI agent, a custom application, or an immersive experience. Our playbook consists of four phases:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {/* Phase 1 */}
          <div className="flex flex-col md:flex-row bg-[#1A1A1C]/80 rounded-xl overflow-hidden h-64 w-full max-w-full mx-auto transition-all duration-300 hover:bg-[#232323]/90 hover:shadow-2xl hover:-translate-y-1">
            <div className="md:w-1/3 w-full flex items-center justify-center bg-[#232323] h-32 md:h-auto md:aspect-square">
              <img src="/process1.png" alt="Discover & Strategize" className="object-cover w-full h-full" />
            </div>
            <div className="md:w-2/3 w-full p-6 flex flex-col justify-between">
              <div>
                <div className="text-lg font-bold mb-2">Discover & Strategize</div>
                <div className="text-gray-300 text-sm mb-4">We dive deep into your business goals and challenges. Our team identifies high-impact opportunities across AI, software, and immersive tech. Together, we define a clear roadmap with business-case justifications for each initiative (aligning technical possibilities with ROI).</div>
              </div>
              <a href="#" className="text-white text-sm flex items-center gap-2 group w-fit">Services <span className="group-hover:translate-x-1 transition-transform">→</span></a>
            </div>
          </div>
          {/* Phase 2 */}
          <div className="flex flex-col md:flex-row bg-[#1A1A1C]/80 rounded-xl overflow-hidden h-64 w-full max-w-full mx-auto transition-all duration-300 hover:bg-[#232323]/90 hover:shadow-2xl hover:-translate-y-1">
            <div className="md:w-1/3 w-full flex items-center justify-center bg-[#232323] h-32 md:h-auto md:aspect-square">
              <img src="/process2.png" alt="Design & Prototype" className="object-cover w-full h-full" />
            </div>
            <div className="md:w-2/3 w-full p-6 flex flex-col justify-between">
              <div>
                <div className="text-lg font-bold mb-2">Design & Prototype</div>
                <div className="text-gray-300 text-sm mb-4">We architect the optimal solution and rapidly build prototypes or MVPs for validation. In this phase, we select the right technologies (appropriate ML models, frameworks, platforms) and iterate based on your feedback and testing, ensuring the concept truly meets your needs before full build-out.</div>
              </div>
              <a href="#" className="text-white text-sm flex items-center gap-2 group w-fit">Services <span className="group-hover:translate-x-1 transition-transform">→</span></a>
            </div>
          </div>
          {/* Phase 3 */}
          <div className="flex flex-col md:flex-row bg-[#1A1A1C]/80 rounded-xl overflow-hidden h-64 w-full max-w-full mx-auto transition-all duration-300 hover:bg-[#232323]/90 hover:shadow-2xl hover:-translate-y-1">
            <div className="md:w-1/3 w-full flex items-center justify-center bg-[#232323] h-32 md:h-auto md:aspect-square">
              <img src="/process3.png" alt="Develop & Integrate" className="object-cover w-full h-full" />
            </div>
            <div className="md:w-2/3 w-full p-6 flex flex-col justify-between">
              <div>
                <div className="text-lg font-bold mb-2">Develop & Integrate</div>
                <div className="text-gray-300 text-sm mb-4">Our engineers securely develop the full solution – whether it’s an AI agent, a custom enterprise software system, or a VR experience – and integrate it seamlessly into your existing systems. Rigorous testing is conducted for performance, security, and data integrity. We remain agile to adapt to new findings or requirements.</div>
              </div>
              <a href="#" className="text-white text-sm flex items-center gap-2 group w-fit">Services <span className="group-hover:translate-x-1 transition-transform">→</span></a>
            </div>
          </div>
          {/* Phase 4 */}
          <div className="flex flex-col md:flex-row bg-[#1A1A1C]/80 rounded-xl overflow-hidden h-64 w-full max-w-full mx-auto transition-all duration-300 hover:bg-[#232323]/90 hover:shadow-2xl hover:-translate-y-1">
            <div className="md:w-1/3 w-full flex items-center justify-center bg-[#232323] h-32 md:h-auto md:aspect-square">
              <img src="/process4.png" alt="Deploy & Optimize" className="object-cover w-full h-full" />
            </div>
            <div className="md:w-2/3 w-full p-6 flex flex-col justify-between">
              <div>
                <div className="text-lg font-bold mb-2">Deploy & Optimize</div>
                <div className="text-gray-300 text-sm mb-4">We launch the solution in your environment (cloud or on-premises) and closely monitor its performance. We train your team for smooth adoption and to establish continuous improvement cycles. Feedback loops and analytics inform ongoing refinements and feature enhancements, ensuring the solution grows with your business and consistently delivers value.</div>
              </div>
              <a href="#" className="text-white text-sm flex items-center gap-2 group w-fit">Services <span className="group-hover:translate-x-1 transition-transform">→</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* CTA + Contact Section */}
   <section className="w-full  text-white py-20 px-4 sm:px-6 md:px-12">
     <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
       
       
       <div className="bg-blackkdrop-blur-xl shadow-lg   rounded-xl p-6 sm:p-4">
         <h2 className="text-3xl sm:text-4xl font-bold mb-4">Let’s <span className=" text-purple-500">Build</span> the Future <span className=" text-purple-500">Together</span>.</h2>
         <p className="text-gray-300 mb-6 text-base sm:text-md">
          Ready to explore how truly autonomous AI agents, robust custom software, or
   immersive experiences can redefine your business? We invite you to connect directly with our
   founders for a strategic discovery call. Tell us about your goals and challenges, and we’ll craft a
   solution that drives real, measurable impact.
         </p>
   
         <div className="mb-6 space-y-2 text-sm sm:text-base">
           <p><strong>Email:</strong> <a className="text-purple-400 hover:underline" href="mailto:info@KLUGSYS.com">info@KLUGSYS.com</a></p>
           <p><strong>Phone:</strong> <a className="text-purple-400 hover:underline" href="tel:+491722773241">+49 172 2773241</a></p>
           <p><strong>Address:</strong> KLUGSYS UG, Aachen, Germany</p>
         </div>
   
         <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
           <h3 className="font-semibold text-lg mb-2">What to Expect from a <span className=" text-purple-500">Founder’s</span> Call</h3>
           <ul className="text-sm text-gray-300 list-disc pl-4 space-y-1">
             <li>No-obligation discussion tailored to your goals</li>
             <li>Insights from similar AI/software projects</li>
             <li>Overview of our KLUGSYS Playbook for success</li>
             <li>Direct access to visionary leadership</li>
             <li className="list-none text-blue-500 underline cursor-pointer"><Link href="/about/what-to-expect-from-founder">        
            Detail
            </Link></li>
           </ul>
         </div>
       </div>
   
   
         <div className="relative rounded-2xl">
         {/* Glowing Effect */}
         <GlowingEffect
           proximity={100}
           spread={30}
           blur={1}
           movementDuration={1.5}
           borderWidth={3}
         />
   
         {/* Card Content */}
         <div className="rounded-2xl border border-[#3a3a4d] bg-gradient-to-br from-[#181c2a]/80 to-[#23243a]/80 p-8 shadow-xl backdrop-blur-md">
           <h3 className="text-lg sm:text-xl font-semibold mb-6 text-white">Start the Conversation</h3>
           <form className="space-y-4">
             <input
               type="text"
               placeholder="Full Name"
               className="w-full bg-transparent border border-[#444] rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
             />
             <input
               type="email"
               placeholder="Business Email"
               className="w-full bg-transparent border border-[#444] rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
             />
             <input
               type="text"
               placeholder="Company Name"
               className="w-full bg-transparent border border-[#444] rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
             />
   
             <select className="w-full bg-transparent border border-[#444] rounded-md px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500">
               <option className="bg-[#1a1a2e] text-white">Select Industry</option>
               <option className="bg-[#1a1a2e] text-white">Finance</option>
               <option className="bg-[#1a1a2e] text-white">Healthcare</option>
               <option className="bg-[#1a1a2e] text-white">Manufacturing</option>
               <option className="bg-[#1a1a2e] text-white">Technology</option>
             </select>
   
             <textarea
               rows={4}
               placeholder="Project Description / Message"
               className="w-full bg-transparent border border-[#444] rounded-md px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
             />
   
             <button
               type="submit"
               className="mt-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full px-6 py-2 text-sm font-medium transition"
             >
               Send Message
             </button>
           </form>
   
           <p className="text-xs text-gray-300 mt-4">
             We typically respond within one business day. You can also engage with{" "}
             <span className="text-purple-400 underline cursor-pointer">Hayy.AI</span>, our voice assistant, to ask questions or schedule a call instantly.
           </p>
         </div>
       </div>
     </div>
   </section>
</section>
    </>
  );
}