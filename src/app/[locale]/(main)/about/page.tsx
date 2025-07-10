
import FadeInOnScroll from "@/components/about/FadeInScroll";
import Image from "next/image";
import MissionVisionSection from "@/components/about/MissionVisionSection";
import Methodology from "@/components/about/Methodology";
const values = [
  {
    title: "Outcome‑Obsessed",
    text: "We measure success by the real, quantifiable business results we deliver to clients. ROI is our North Star, and every project begins with understanding how it will create value."
  },
  {
    title: "Integrity & Ethics",
    text: "Data privacy, security, and algorithmic fairness are nonnegotiable. Every solution is built with ethical standards and compliance from day one, ensuring a technology that customers and stakeholders can trust."
  },
  {
    title: "Elite Expertise",
    text: "We blend academic rigor with pragmatic execution. Our team includes elite members and industry veterans in AI, software engineering, and immersive tech, all working together to solve hard problems in innovative ways."
  },
  {
    title: "Transparent Collaboration",
    text: "We follow a clear, step‑by‑step Digital Transformation Playbook that gives clients visibility and input at every stage. From the initial concept through deployment, we foster open communication and true partnership."
  },
  {
    title: "Continuous Innovation",
    text: "Technology never stands still, and neither do we. We stay at the cutting edge of AI advancements, emerging software architectures, and XR (extended reality) technologies to keep our clients ahead of the curve."
  }
];

const leaders = [
  { name: "[Founder 1 Name]", role: "Chief Executive Officer (CEO)" },
  { name: "[Founder 2 Name]", role: "Chief Operating Officer (COO)" },
  { name: "[Founder 3 Name]", role: "Chief Information Officer (CIO)" },
  { name: "[Founder 4 Name]", role: "Chief Technology Officer (CTO)" },
  { name: "[Founder 5 Name]", role: "Chief Revenue Officer (CRO)" },
  { name: "[Founder 6 Name]", role: "Chief Strategy Officer (CSO)" },
];



export default function About(){
    return(

        <>

        <section
  className="relative w-full bg-[#0B0F1C] text-white overflow-hidden flex items-center justify-center px-4 sm:px-8 lg:px-20"
  style={{ height: 'calc(100vh - 95px)' }}
>
    
  <div className="absolute inset-0 z-0">
    <Image
      src="/Ellipse 2.png"
      alt="Gradient Background"
      fill
      className="object-cover"
      priority
    />
  </div>

  {/* Content */}
  <div className="relative z-10 max-w-5xl text-center">
    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
      Pioneering the <span className="text-purple-500">Future</span> of Enterprise AI & Digital Innovation – <span className="text-purple-500">The KLUGSYS</span> Story
    </h1>
    <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-gray-200">
      <span className="text-purple-500">KLUGSYS</span> was founded by visionary technologists and business strategists with a
      single mission: to unlock the true potential of intelligent automation and immersive digital
      solutions for enterprises. We are more than developers – we are your <span className="text-purple-500">partners in
      transformation</span>. Guided by a philosophy that prioritizes measurable impact, ethical innovation,
      and unwavering collaboration, we work alongside our clients to drive meaningful change across
      every technological frontier. Here’s who we are and what we stand for:
    </p>
  </div>
</section>

<main className="bg-[#0B0F1C] text-white min-h-screen">
      <MissionVisionSection/>
    </main>

<section className="w-full bg-[#0B0F1C] px-4 sm:px-8 lg:px-20">
    <div className="max-w-7xl mx-auto text-center mb-12">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
        Core <span className="text-purple-400">Values</span>
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {values.map((v, i) => (
        <FadeInOnScroll key={v.title} delay={i * 100}>
          <div className="h-full flex flex-col bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/10 ring-1 ring-white/5 transition hover:shadow-xl hover:scale-[1.02]">
            <h3 className="text-xl font-semibold text-white mb-3">{v.title}</h3>
            <p className="text-white/90 flex-grow">{v.text}</p>
          </div>
        </FadeInOnScroll>
      ))}
    </div>
  </section>

<section className="w-full bg-[#0B0F1C] py-20 px-4 sm:px-8 lg:px-20">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
          Leadership <span className="text-purple-400">Team</span>
        </h2>
        <p className="text-white/70 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          When you partner with KLUGSYS, you get direct access to the leaders driving our vision. Our
founders and leadership team have decades of combined experience in AI research, enterprise
software, and business strategy.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 place-items-center">
        {leaders.map((leader, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center relative group"
          >
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white/10 border border-white/20 backdrop-blur-md shadow-lg mb-4 group-hover:scale-105 transition-transform" />
            <div>
              <h3 className="text-white text-lg sm:text-xl font-semibold">
                {leader.name}
              </h3>
              <p className="text-purple-400 text-sm sm:text-base font-medium mt-1">
                {leader.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
        
        <Methodology/>
        


        <section className="w-full bg-gradient-to-r from-black via-[#0B0F1C] to-black text-white py-16 px-4 sm:px-10 lg:px-24">
      <div className="max-w-6xl mx-auto text-center flex flex-col items-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Let’s Build the Future Together
        </h2>
        <p className="text-gray-400 text-base sm:text-lg max-w-2xl mb-8">
          Connect with our team to explore how KLUGSYS can help drive your enterprise transformation.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <a
            href="tel:+491722773241"
            className="bg-purple-600 hover:bg-purple-700 transition px-8 py-3 rounded-full text-lg font-semibold shadow-md"
          >
            📞 Call Us
          </a>
          <a
            href="mailto:info@KLUGSYS.com"
            className="bg-purple-600 hover:bg-purple-700 transition px-8 py-3 rounded-full text-lg font-semibold shadow-md"
          >
            ✉️ Email Us
          </a>
        </div>

        {/* Contact Info */}
        <div className="text-sm sm:text-base text-gray-400 space-y-1">
          <p><strong>Email:</strong> <a href="mailto:info@KLUGSYS.com" className="hover:text-purple-400">info@KLUGSYS.com</a></p>
          <p><strong>Phone:</strong> <a href="tel:+491722773241" className="hover:text-purple-400">+49 172 2773241</a></p>
          <p><strong>Address:</strong> KLUGSYS UG, Aachen, Germany</p>
        </div>
      </div>
    </section>

</>
    );
}