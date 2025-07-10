import Image from "next/image";
// import { CardSpotlight } from "../ui/card-spotlight";

const steps = [
  {
    title: "Discover & Strategize",
    content:
      "We dive deep into your business goals and challenges. Our team identifies high-impact opportunities across AI, software, and immersive tech. Together, we define a clear roadmap with business-case justifications for each initiative (aligning technical possibilities with ROI).",
    image: "/1.gif",
  },
  {
    title: "Design & Prototype",
    content:
      "We architect the optimal solution and rapidly build prototypes or MVPs for validation. In this phase, we select the right technologies (appropriate ML models, frameworks, platforms) and iterate based on your feedback and testing, ensuring the concept truly meets your needs before full build-out.",
    image: "/2.gif",
  },
  {
    title: "Develop & Integrate",
    content:
      "Our engineers securely develop the full solution – whether it’s an AI agent, a custom enterprise software system, or a VR experience – and integrate it seamlessly into your existing systems. Rigorous testing is conducted for performance, security, and data integrity. We remain agile to adapt to new findings or requirements.",
    image: "/3.gif",
  },
  {
    title: "Deploy & Optimize",
    content:
      "We launch the solution in your environment (cloud or on-premises) and closely monitor its performance. We train your team for smooth adoption and to establish continuous improvement cycles. Feedback loops and analytics inform ongoing refinements and feature enhancements, ensuring the solution grows with your business and consistently delivers value.",
    image: "/4.gif",
  },
];

export default function Methodology(){
    return(
        <section className="w-full bg-white py-20 px-4 sm:px-8 lg:px-20">
  <div className="max-w-7xl mx-auto text-center mb-16">
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B0F1C]">
      Our Proven Methodology –{" "}
      <span className="text-purple-600">KLUGSYS Playbook</span>
    </h2>
    <p className="text-gray-600 mt-4 max-w-4xl mx-auto text-base sm:text-lg">
      We believe that successful innovation requires a structured yet flexible approach.
      Our proprietary Digital Transformation Playbook guides every project, ensuring transparency,
      efficiency, and a clear line of sight to your strategic goals – whether we’re developing an AI agent,
      a custom application, or an immersive experience. Our playbook consists of four phases:
    </p>
  </div>
   {/* <CardSpotlight>      */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-16 gap-x-10">
    {steps.map((step, index) => (
      <div
        key={index}
        className={`bg-gradient-to-br from-black via-[#0B0F1C] to-gray-900 
        border border-purple-800/30 text-white backdrop-blur-md 
        rounded-2xl shadow-xl transition hover:shadow-purple-500/30 
        hover:scale-[1.02] flex flex-col overflow-hidden ${
          index % 2 === 0 ? "sm:translate-y-[-30px]" : "sm:translate-y-[30px]"
        }`}
      >
        {/* Full-width image at top */}
        <div className="w-full h-40 relative">
          <Image
            src={step.image}
            alt={step.title}
            fill
            className="object-cover w-full h-full"
          />
        </div>

        {/* Card content */}
        <div className="p-6 text-center flex flex-col items-center justify-start">
          <h3 className="text-lg font-semibold text-purple-400 mb-3">
            {step.title}
          </h3>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            {step.content}
          </p>
        </div>
      </div>
    ))}
  </div>
  {/* </CardSpotlight> */}
  
</section>

    );
}
