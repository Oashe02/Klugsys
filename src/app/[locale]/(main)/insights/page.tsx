'use client';
import Image from "next/image";
import { GlowingEffect } from "@/components/services/ui/glowing-effect";
import React from "react";
import { Boxes } from "@/components/ui/background-boxes";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";



export default function insights() {
  return (
    <>
    <div className="h-[calc(100vh-100px)] relative w-full overflow-hidden bg-purple-600 flex flex-col items-center justify-center">
        <Boxes />
      {/* <div className="absolute inset-0 w-full h-full bg-purple-500 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" /> */}
 
      
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 sm:gap-16 px-6 sm:px-12 lg:px-20">
    
    
    <div className="text-center md:text-left px-2 sm:px-0">
      <h1 className="text-white text-3xl sm:text-5xl lg:text-5xl font-bold leading-tight mb-6">
        Unleashing Intelligence & Innovation – Insights from the Forefront
        of Digital Transformation
      </h1>
      

      
      <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center">
        <Link href="#articles">
          <Button className="rounded-full px-6 py-3 text-sm sm:text-base font-medium bg-white text-black hover:bg-gray-100 transition">
            Read more
          </Button>
        </Link>
      </div>
    </div>

    
        <div className="relative w-full h-[176px] sm:h-[240px] md:h-[288px] lg:h-[320px] xl:h-[360px]">
      <Image
        src="/ai3.gif"
        alt="AI Abstract Illustration"
        fill
        className="object-contain"
        priority
      />
    </div>
  </div>
    </div>

    
 {/* <section className="relative h-[calc(100vh-100px)] w-full bg-[#8743B6] text-white overflow-hidden flex items-center justify-center px-4 sm:px-8 lg:px-20">
  
  
</section> */}



<section className="bg-black">
    

<section className="w-full bg-black pt-20 px-4 sm:px-8 lg:px-20 flex flex-col items-center justify-center relative">
  {/* Background image container */}
  <div className="relative w-full max-w-5xl h-[400px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl">
    <Image
      src="/container.png"
      alt="Hero Image"
      fill
      className="object-cover"
      priority
    />
  </div>
  <CardContainer className="inter-var">
      <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-2xl sm:w-[40rem] h-auto rounded-xl p-6 border -mt-40  ">
        <CardItem>
         <h4 className="text-l sm:text-xl md:text-2xl font-bold mb-6">
      <span>Fueling the</span> <span className=" text-purple-500">Future</span> of Tech with <span className=" text-purple-500">Insight</span>
    </h4>
        </CardItem>
        <CardItem>
          <p className="text-base sm:text-md text-grey-700 leading-relaxed">
      We are passionate about advancing conversation in enterprise AI, software development, and immersive technology.
      In our Insights section, <span className="text-purple-600">KLUGSYS</span> experts share thought leadership, discuss emerging trends, and provide practical
      guidance to help you navigate the future of tech. Dive into our resources to inform and inspire your digital
      transformation journey.
    </p>
        </CardItem>
        
        <div className="flex justify-between items-center mt-2">
          
          <CardItem
            translateZ={20}
            as="button"
            className="px-4 py-2 rounded-xl bg-black dark:bg-white dark:text-black text-white text-xs font-bold"
          >
            Read More
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
</section>

{/* <section className="w-full py-20 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16  text-black">
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
      <span>Fueling the</span> <span className=" text-purple-500">Future</span> of Tech with <span className=" text-purple-500">Insight</span>
    </h2>
    <p className="text-base sm:text-lg text-grey-700 leading-relaxed">
      We are passionate about advancing conversation in enterprise AI, software development, and immersive technology.
      In our Insights section, <span className="text-purple-600">KLUGSYS</span> experts share thought leadership, discuss emerging trends, and provide practical
      guidance to help you navigate the future of tech. Dive into our resources to inform and inspire your digital
      transformation journey.
    </p>
  </div>
</section> */}


    
<section className="w-full text-white px-4 sm:px-8 py-16">
  <div className="max-w-7xl mx-auto lg:flex lg:gap-8">
    {/* Left Column */}
    <div className="w-full lg:w-1/2 sticky top-8 h-fit mb-10 lg:mb-0">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">
        <span className="text-purple-500">Blog</span>
      </h2>
      <p className="text-gray-300 text-base sm:text-lg mb-6">
        Explore articles, updates, and expert insights on a regular basis. Our blog covers a range of timely
        topics and deep dives, such as:
      </p>
      <div className="relative w-full h-[176px] sm:h-[240px] md:h-[288px] lg:h-[320px] xl:h-[360px]">
  <Image
    src="/ai3.gif"
    alt="AI Abstract Illustration"
    fill
    className="object-contain"
    priority
  />
</div>

    </div>

    {/* Right Column */}
    <div className="w-full lg:w-1/2 space-y-6">
      {[
        {
          title: "Beyond Automation: ",
          image: "/1.gif",
          description: "Why Autonomous AI Agents Are the Future of Enterprise Efficiency.",
        },
        {
          title: "The Ethical Imperative: ",
          image: "/2.gif",
          description: "Building Trustworthy AI Agents with Data Privacy by Design.",
        },
        {
          title: "RAG vs. Fine-Tuning: ",
          image: "/3.gif",
          description: "Choosing the Right LLM Strategy for Your AI Initiative.",
        },
        {
          title: "Reinventing Supply Chains: ",
          image: "/4.gif",
          description: "How Multi-Agent Systems Are Revolutionizing Logistics.",
        },
        {
          title: "Self-Hosted AI: ",
          image: "/5.gif",
          description: "The Key to Data Sovereignty in Regulated Industries.",
        },
        {
          title: "The AI-Augmented Workforce: ",
          image: "/6.gif",
          description: "Empowering Employees with Intelligent Agents.",
        },
        {
          title: "Scaling Software: ",
          image: "/1.gif",
          description: "Full Stack Strategies for Enterprise Applications.",
        },
        {
          title: "Blockchain in Business: ",
          image: "/2.gif",
          description: "Enhancing Transparency and Traceability in Supply Chains.",
        },
        {
          title: "VR for Training: ",
          image: "/3.gif",
          description: "Transforming Industrial Education with Virtual Reality.",
        },
        {
          title: "AR in Marketing: ",
          image: "/4.gif",
          description: "Creating Immersive Customer Experiences with Augmented Reality.",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="bg-[#0B0F1C] rounded-2xl overflow-hidden border border-white/10 shadow-md hover:shadow-lg transition flex flex-col sm:flex-row"
        >
          {/* Image */}
          <div className="relative w-full sm:w-1/3 h-48 sm:h-auto">
            <img
              src={item.image}
              alt={item.title}
              className="object-cover w-full h-full"
            />
          </div>

          {/* Content */}
          <div className="sm:w-2/3 p-5 flex flex-col justify-center">
            <h3 className="text-white text-base sm:text-lg font-semibold leading-snug mb-2">
              {item.title}
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mb-4 leading-relaxed">
              {item.description}
            </p>
            <a
              href="#" onClick={(e) => e.preventDefault()}
              className="text-purple-500 text-sm sm:text-base font-semibold hover:underline"
            >
              Read More
            </a>
          </div>
            </div>
      ))}
    </div>
  </div>
</section>


   <section className="w-full bg-black text-white py-16 px-4 sm:px-8 lg:px-20">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
    {/* Left Sticky Section */}
    <div className="sticky top-8 h-fit w-full self-start">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">
        Whitepaper <span className="text-purple-500">& </span>Guide
      </h2>
      <p className="text-gray-300 text-base sm:text-lg">
       In-depth analyses and how-to guides for decision-makers and practitioners. Our whitepapers
provide research- backed insights and strategic frameworks. Upcoming and available titles
include:
      </p>
    </div>

    {/* Right Cards Section */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {[
        {
          title: "The Enterprise Guide to Autonomous AI Agent Adoption",
          desc: "A Phased Playbook for Success.",
          image: "/1.gif",
        },
        {
          title: " Securing Your AI",
          desc: " Best Practices for On-Premises & Hybrid AI Deployments.",
          image: "/2.gif",
        },
        {
          title: "Measuring AI ROI",
          desc: "A Framework for Quantifying the Value of Intelligent Automation.",
          image: "/3.gif",
        },
        {
          title: "Generative AI in the Enterprise",
          desc: "From Content Creation to Strategic Decision-Making.",
          image: "/5.gif",
        },
        {
          title: "Next-Gen Software Architecture",
          desc: "Building Scalable Full Stack Systems.",
          image: "/5.gif",
        },
        {
          title: "Blockchain for Business",
          desc: "Unlocking Trust and Efficiency with DLT.",
          image: "/6.gif",
        },
        {
          title: "The Business Case for Immersive Tech",
          desc: "VR & AR’s Role in Enterprise Innovation.",
          image: "/7.gif",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="bg-black rounded-xl border-b border-l border-r border-white shadow-[0_5px_15px_rgba(255,255,255,0.2)] overflow-hidden flex flex-col"
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-40 object-cover"
          />
          <div className="bg-white text-black p-4 flex flex-col justify-between h-[120px]">
            <h3 className="text-md font-semibold leading-snug">{item.title}</h3>
            <p className="text-sm mt-2 line-clamp-3">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>



<section className="w-full text-white py-20 px-4 sm:px-8 lg:px-16">
  <div className="max-w-7xl mx-auto text-center mb-12">
    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
      Webinars <span className="text-purple-500">&</span> Videos
    </h2>
    <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
      Live and on-demand learning opportunities from the KLUGSYS team. Join us for webinars, virtual
      panels, and video series such as:
    </p>
  </div>

  <div className="max-w-7xl mx-auto space-y-8">
    {[
      {
        title: "Live Demo: An Autonomous AI Agent Orchestrating a Complex Business Process (Webinar)",
        image: "/web1.png",
      },
      {
        title: "Expert Panel: The Future of AI in Highly Regulated Industries (Panel Discussion)",
        image: "/web2.png",
      },
      {
        title: "Tech Deep Dive: Building Scalable RAG Architectures for Enterprise AI (Technical Webinar)",
        image: "/web3.png",
      },
      {
        title: "Microservices 101: Architecting a Microservices-Based Enterprise Application (Webinar)",
        image: "/web4.png",
      },
      {
        title: "Exploring the Metaverse: Opportunities for Enterprises in VR/AR (Video Series)",
        image: "/web5.png",
      },
      {
        title: "Case Study Walkthrough: Implementing Blockchain for Secure Data Exchange (Video)",
        image: "/web6.png",
      },
    ]
      .reduce<{ title: string; image: string }[][]>((rows, item, index) => {
        if (index % 2 === 0) rows.push([item]);
        else rows[rows.length - 1].push(item);
        return rows;
      }, [])
      .map((pair, rowIndex) => (
        <div key={rowIndex} className="flex flex-col sm:flex-row gap-6 sm:gap-8">
          {pair.map((item, colIndex) => {
            const isWide =
              (rowIndex % 2 === 0 && colIndex === 0) ||
              (rowIndex % 2 === 1 && colIndex === 1);

            return (
              <div
                key={item.title}
                className={`${
                  isWide ? "w-full sm:w-2/3" : "w-full sm:w-1/3"
                } bg-black border border-none rounded-xl p-4 flex flex-col transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-[1.02] hover:border-purple-600 hover:shadow-[0_8px_30px_rgb(128_90_213_/_0.25)]`}
              >
                <div className="w-full h-48 mb-4 overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <h3 className="text-base sm:text-lg font-semibold leading-snug">
                  {item.title}
                </h3>
              </div>
            );
          })}
        </div>
      ))}
  </div>
</section>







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
