
import ServicePage from "@/components/services/service-page";
import { HoverEffect } from "@/components/ui/card-hover-effect";

import { useState } from "react";
import React from "react";
import { FaVrCardboard, FaGamepad, FaCalendarAlt, FaRegComment } from "react-icons/fa";


const cardData = [
  {
    icon: <FaVrCardboard className="text-2xl text-purple-400" />,
    title: "VR Training Solutions",
    desc: "whether it's exploring distant galaxies, diving into the depths of the ocean",
    link: "#",
  },
  {
    icon: <FaGamepad className="text-2xl text-purple-400" />,
    title: "VR Gaming Experiences",
    desc: "whether it's exploring distant galaxies, diving into the depths of the ocean",
    link: "#",
  },
  {
    icon: <FaCalendarAlt className="text-2xl text-purple-400" />,
    title: "Event Hosting Services",
    desc: "whether it's exploring distant galaxies, diving into the depths of the ocean",
    link: "#",
  },
  {
    icon: <FaVrCardboard className="text-2xl text-purple-400" />,
    title: "VR Training Solutions",
    desc: "whether it's exploring distant galaxies, diving into the depths of the ocean",
    link: "#",
  },
  {
    icon: <FaGamepad className="text-2xl text-purple-400" />,
    title: "VR Gaming Experiences",
    desc: "whether it's exploring distant galaxies, diving into the depths of the ocean",
    link: "#",
  },
  {
    icon: <FaCalendarAlt className="text-2xl text-purple-400" />,
    title: "Event Hosting Services",
    desc: "whether it's exploring distant galaxies, diving into the depths of the ocean",
    link: "#",
  },
];

const hoverItems = cardData.map((card) => ({
  link: card.link,
  customContent: (
    <>
      <div className="flex items-center gap-3">
        {card.icon}
        <span className="text-lg font-semibold text-white">{card.title}</span>
      </div>
      <div className="text-gray-300 text-sm mt-2">{card.desc}</div>
      <span className="text-sm text-white flex items-center gap-2 group w-fit mt-2 hover:text-purple-400 transition">
        Learn More <span className="group-hover:translate-x-1 transition-transform">→</span>
      </span>
    </>
  ),
}));

// Blog preview data
const blogData = [
  {
    title: "Understanding Key Terms Every Client Should Know",
    date: "June 11, 2024",
    comments: 21,
    image: "/process1.png",
  },
  {
    title: "The Impact of Digitalization on Legal Practice",
    date: "May 12, 2024",
    comments: 5,
    image: "/process2.png",
  },
  {
    title: "Tips for Choosing the Right Attorney for Your Case",
    date: "October 3, 2024",
    comments: 13,
    image: "/process3.png",
  },
];

const Services = () => {
  return (
    <div>
      <ServicePage />
      {/* New Section Matching Screenshot */}
      <section className="w-full bg-gradient-to-br from-[#18181b] to-[#232336] py-12 px-4 sm:px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-semibold text-white text-center mb-10 md:mb-14">
          Experience the difference of working with a team dedicated to your success
        </h1>
        <HoverEffect items={hoverItems} />
      </div>
    </section>

      {/* Blog Preview Section - Responsive, like image */}
      <section className="w-full bg-gradient-to-br from-[#18181b] to-[#232336] py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-semibold text-white text-center mb-12">
            See the Latest Our Blog!
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14 w-full">
            {blogData.map((blog, idx) => (
              <div
                key={idx}
                className="bg-[#e0e4ea] rounded-2xl shadow-lg overflow-hidden flex flex-col min-h-[340px] transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full object-cover"
                  style={{ height: "60%" }}
                />
                <div className="flex flex-col justify-between p-4 bg-[#2d2540]" style={{ height: "40%" }}>
                  <div className="text-white text-base font-medium mb-1 min-h-[40px]">
                    {blog.title}
                  </div>
                  <div className="flex items-center justify-between text-gray-300 text-xs mt-auto">
                    <span>{blog.date}</span>
                    <span className="flex items-center gap-1">
                      <FaRegComment className="inline-block" /> {blog.comments}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>






    </div>
  );
};

export default Services;
