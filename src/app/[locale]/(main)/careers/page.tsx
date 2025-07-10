// "use client"

// import { Card, CardContent } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Users, Zap, Globe, Rocket, ArrowRight } from "lucide-react"
// import Image from "next/image"
// import { useState } from "react"

// export default function CareersPage() {
//   const [email, setEmail] = useState("")

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
//       {/* Hero Section */}
//       <section className="relative overflow-hidden">
//         {/* Text Section */}
//         <div className="relative px-4 py-8 sm:px-6 sm:py-10">
//           <div className="mx-auto max-w-4xl text-center">
//             <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl tracking-tight">
//               Join the KLUGSYS tribe.{" "}
//               <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
//                 Build. Own. Grow.
//               </span>
//             </h1>
//             <p className="mx-auto max-w-2xl text-base text-gray-200 sm:text-lg md:text-xl leading-relaxed">
//               At KLUGSYS, you're not just another employee. You're a Builder, a Visionary, a Leader.
//             </p>
//           </div>
//         </div>

//         {/* Team Photo Section */}
//         <div className="relative h-48 sm:h-64 md:h-80 lg:h-96 w-full overflow-hidden">
//           <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 to-transparent z-10"></div>
//           <Image
//             src="https://d33609liqwio9r.cloudfront.net/2025-07-09T17:34:02.506Z-team_photo_imresizer.jpg"
//             alt="KLUGSYS team photo - Required: 1200x600px"
//             fill
//             className="object-cover object-center"
//             priority
//           />
//         </div>
//       </section>

//       {/* Titles Don't Build Things Section */}
//       <section className="px-4 py-12 bg-gray-50">
//         <div className="mx-auto max-w-4xl text-center">
//           <h2 className="mb-8 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl leading-tight">
//             Titles don't build things... people do.
//           </h2>

//           <div className="mb-8">
//             <div className="relative mx-auto max-w-4xl group">
//               <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-2xl transition-all duration-500"></div>
//               <Image
//                 src="https://d33609liqwio9r.cloudfront.net/2025-07-09T17:43:47.227Z-young_team_1000x400.jpg"
//                 alt="KLUGSYS team office - Required: 1000x400px"
//                 width={1000}
//                 height={400}
//                 className="relative rounded-2xl object-cover w-full h-48 sm:h-64 md:h-80 lg:h-96 border border-purple-400/30 hover:border-purple-300/50 transition-all duration-500"
//               />
//             </div>
//           </div>

//           <div className="mx-auto max-w-3xl space-y-6">
//             <p className="text-base text-gray-600 sm:text-lg md:text-xl leading-relaxed">
//               Here, you'll get the freedom to own your work, the trust to take big swings, and the opportunity to level
//               up fast.
//             </p>
//             <p className="text-sm text-gray-500 sm:text-base leading-relaxed">
//               If you're someone who gets excited by challenges, thrives on innovation, and wants to make a real dent in
//               the world - welcome. You just found your people!
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Why KLUGSYS Section */}
//       <section className="py-12 bg-white relative overflow-hidden">
//         <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
//           <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
//             {/* Left side - Text */}
//             <div className="text-left">
//               <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl lg:text-6xl leading-tight">
//                 Why KLUGSYS?
//                 <br />
//                 <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
//                   Because You're
//                 </span>
//                 <br />
//                 Meant for More.
//               </h2>
//             </div>

//             {/* Right side - Cards Grid */}
//             <div className="grid gap-6 sm:grid-cols-2">
//               {/* Total Ownership Card */}
//               <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 border-0 transition-all duration-500 rounded-xl group hover:scale-105">
//                 <CardContent className="p-6">
//                   <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 group-hover:scale-110 transition-transform duration-300">
//                     <Users className="h-6 w-6 text-white" />
//                   </div>
//                   <h3 className="mb-3 text-lg font-bold text-gray-900">Total ownership</h3>
//                   <p className="text-sm text-gray-600 leading-relaxed">
//                     Your ideas matter here. You lead the projects. You make the calls. You drive the impact.
//                   </p>
//                 </CardContent>
//               </Card>

//               {/* Work that Actually Matters Card */}
//               <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 border-0 transition-all duration-500 rounded-xl group hover:scale-105">
//                 <CardContent className="p-6">
//                   <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 group-hover:scale-110 transition-transform duration-300">
//                     <Zap className="h-6 w-6 text-white" />
//                   </div>
//                   <h3 className="mb-3 text-lg font-bold text-gray-900">Work that actually matters</h3>
//                   <p className="text-sm text-gray-600 leading-relaxed">
//                     No busywork. No fluff. What you build here moves the needle and helps shape the future.
//                   </p>
//                 </CardContent>
//               </Card>

//               {/* Freedom to Build Card */}
//               <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 border-0 transition-all duration-500 rounded-xl group hover:scale-105">
//                 <CardContent className="p-6">
//                   <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 group-hover:scale-110 transition-transform duration-300">
//                     <Rocket className="h-6 w-6 text-white" />
//                   </div>
//                   <h3 className="mb-3 text-lg font-bold text-gray-900">Freedom to Build</h3>
//                   <p className="text-sm text-gray-600 leading-relaxed">
//                     No micromanagement. Just you, your ideas, and the green light to ship, scale, and make things
//                     happen.
//                   </p>
//                 </CardContent>
//               </Card>

//               {/* Global Work Card */}
//               <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 border-0 transition-all duration-500 rounded-xl group hover:scale-105">
//                 <CardContent className="p-6">
//                   <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 group-hover:scale-110 transition-transform duration-300">
//                     <Globe className="h-6 w-6 text-white" />
//                   </div>
//                   <h3 className="mb-3 text-lg font-bold text-gray-900">Global Work. Real Reach.</h3>
//                   <p className="text-sm text-gray-600 leading-relaxed">
//                     Work with teams, partners, and customers across the globe. Your ideas won't just stay local—they'll
//                     make waves worldwide.
//                   </p>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Gallery Section */}
//       <section className="px-4 py-12 bg-gray-50">
//         <div className="mx-auto max-w-7xl">
//           <div className="grid gap-6 lg:grid-cols-3">
//             {/* Left side - Fortune favours the bold */}
//             <div className="lg:col-span-1">
//               <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden group">
//                 <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-lg transition-all duration-500"></div>
//                 <Image
//                   src="https://d33609liqwio9r.cloudfront.net/2025-07-09T17:49:27.651Z-group_tall_imag_400x500.jpg"
//                   alt="Fortune favours the bold image - Required: 400x500px"
//                   fill
//                   className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
//                 />
//               </div>
//             </div>

//             {/* Right side - Photo Grid (2x3) */}
//             <div className="lg:col-span-2">
//               <div className="grid grid-cols-2 gap-4 h-[400px] lg:h-[500px]">
//                 {/* Top Row */}
//                 <div className="relative rounded-2xl overflow-hidden group">
//                   <div className="absolute inset-0 bg-gradient-to-r from-purple-500/15 to-pink-500/15 blur-lg transition-all duration-500"></div>
//                   <Image
//                     src="https://d33609liqwio9r.cloudfront.net/2025-07-09T17:56:05.381Z-ceharful_group_240x160.jpg"
//                     alt="Office photo - Required: 240x160px"
//                     fill
//                     className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
//                   />
//                 </div>

//                 <div className="relative rounded-2xl overflow-hidden group">
//                   <div className="absolute inset-0 bg-gradient-to-r from-pink-500/15 to-purple-500/15 blur-lg transition-all duration-500"></div>
//                   <Image
//                     src="https://d33609liqwio9r.cloudfront.net/2025-07-09T17:59:12.152Z-chearful_grouptwo_240x160.jpg"
//                     alt="Office photo - Required: 240x160px"
//                     fill
//                     className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
//                   />
//                 </div>

//                 {/* Middle Row */}
//                 <div className="relative rounded-2xl overflow-hidden group">
//                   <div className="absolute inset-0 bg-gradient-to-r from-purple-500/15 to-pink-500/15 blur-lg transition-all duration-500"></div>
//                   <Image
//                     src="https://d33609liqwio9r.cloudfront.net/2025-07-09T18:00:53.038Z-chearful_grow_three_240x160.jpg"
//                     alt="Office photo - Required: 240x160px"
//                     fill
//                     className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
//                   />
//                 </div>

//                 <div className="relative rounded-2xl overflow-hidden group">
//                   <div className="absolute inset-0 bg-gradient-to-r from-pink-500/15 to-purple-500/15 blur-lg transition-all duration-500"></div>
//                   <Image
//                     src="https://d33609liqwio9r.cloudfront.net/2025-07-09T18:02:54.579Z-chearful_group_four_240x160.jpg"
//                     alt="Office photo - Required: 240x160px"
//                     fill
//                     className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
//                   />
//                 </div>

//                 {/* Bottom Row */}
//                 <div className="relative rounded-2xl overflow-hidden group">
//                   <div className="absolute inset-0 bg-gradient-to-r from-purple-500/15 to-pink-500/15 blur-lg transition-all duration-500"></div>
//                   <Image
//                     src="https://d33609liqwio9r.cloudfront.net/2025-07-09T18:05:06.673Z-team_photo_240x160.jpg"
//                     alt="Office photo - Required: 240x160px"
//                     fill
//                     className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
//                   />
//                 </div>

//                 <div className="relative rounded-2xl overflow-hidden group">
//                   <div className="absolute inset-0 bg-gradient-to-r from-pink-500/15 to-purple-500/15 blur-lg transition-all duration-500"></div>
//                   <Image
//                     src="https://d33609liqwio9r.cloudfront.net/2025-07-09T18:06:56.153Z-young_team_1_240x160.jpg"
//                     alt="Office photo - Required: 240x160px"
//                     fill
//                     className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Current Opportunities Section */}
//       <section className="px-4 py-12 bg-white">
//         <div className="mx-auto max-w-4xl">
//           <div className="text-center">
//             <h1 className="mb-6 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl leading-tight">
//               Team up with KLUGSYS & design what's next in the world of AI
//             </h1>

//             <p className="mb-12 text-base text-gray-600 leading-relaxed max-w-3xl mx-auto sm:text-lg">
//               If building AI-driven experiences gets your heart racing, jump in. We're here to reshape the future - one
//               pixel, one interaction, & one bold idea at a time.
//             </p>

//             <div className="mb-8 text-left max-w-2xl mx-auto">
//               <h2 className="mb-6 text-2xl font-semibold text-gray-900">Current openings</h2>

//               <div className="space-y-4 text-gray-600 leading-relaxed text-sm sm:text-base">
//                 <p>
//                   KLUGSYS is growing quickly, and we are always on the lookout for talented innovators to join our
//                   team. We expect to be hiring for roles such as full-stack engineers, AI researchers/architects, and
//                   XR (extended reality) designers in the near future. If you’re passionate about building the future of
//                   AI and digital technology, we would like to hear from you.
//                 </p>

//                 <p>
//                   In the meantime, feel free to reach out through our Contact form for any career inquiries, or check
//                   back later for detailed job postings and opportunities to join the KLUGSYS team.
//                 </p>
//               </div>


//               <div className="text-center mt-8">
//                 <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-full font-semibold text-base shadow-xl hover:shadow-purple-500/30 transition-all duration-500 group">
//                   Explore jobs{" "}
//                   <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
//                 </Button>
//               </div>
//             </div>

//             <blockquote className="text-lg italic text-gray-500 font-medium">
//               {"We're always hunting for game-changers."}
//             </blockquote>
//           </div>
//         </div>
//       </section>

//       {/* Hero Card + Newsletter Section */}
//       <section className="px-6 py-20 bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 relative overflow-hidden">
//         <div className="relative mx-auto max-w-5xl">
//           {/* Hero Card */}
//           <div className="mb-20">
//             <Card className="bg-white/10 backdrop-blur-2xl border border-purple-400/30 shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 rounded-3xl group hover:scale-105">
//               <CardContent className="p-10 md:p-16">
//                 <div className="flex flex-col md:flex-row items-center justify-between gap-8">
//                   <div className="text-left">
//                     <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
//                       KLUGSYS is more than a workplace
//                       <br />
//                       it's a launchpad.
//                     </h2>
//                     <p className="text-gray-200 text-xl">Ready to build your future? Let's go</p>
//                   </div>
//                   <Button
//                     size="lg"
//                     className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-10 py-4 rounded-full font-semibold text-lg shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 group/btn"
//                   >
//                     Join Now{" "}
//                     <ArrowRight className="ml-3 h-5 w-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
//                   </Button>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//           {/* Newsletter Section */}
//           <div className="text-center">
//             <h3 className="text-3xl font-bold text-white mb-4">Join 13,376+ subscribers</h3>
//             <p className="text-gray-300 mb-10 text-lg">We share stories around AI agents every 2 weeks. No spam.</p>

//             <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
//               <Input
//                 type="email"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="bg-white/10 border-purple-400/30 text-white placeholder:text-gray-300 focus:border-purple-300/50 rounded-full px-8 py-4 text-lg backdrop-blur-xl"
//               />
//               <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-10 py-4 rounded-full font-semibold text-lg shadow-2xl hover:shadow-purple-500/30 transition-all duration-500">
//                 Subscribe
//               </Button>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }






"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Zap, Globe, Rocket, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";

export default function CareersPage() {
  const [email, setEmail] = useState("");
  const t = useTranslations();
  const data: LangType["CareersPage"] = t.raw("CareersPage");

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Text Section */}
        <div className="relative px-4 py-8 sm:px-6 sm:py-10">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl tracking-tight">
              {data.hero.title}{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
                {data.hero.highlight}
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-base text-gray-200 sm:text-lg md:text-xl leading-relaxed">
              {data.hero.description}
            </p>
          </div>
        </div>

        {/* Team Photo Section */}
        <div className="relative h-48 sm:h-64 md:h-80 lg:h-96 w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 to-transparent z-10"></div>
          <Image
            src="https://d33609liqwio9r.cloudfront.net/2025-07-09T17:34:02.506Z-team_photo_imresizer.jpg"
            alt={data.hero.imageAlt}
            fill
            className="object-cover object-center"
            priority
          />
        </div>
      </section>

      {/* Titles Don't Build Things Section */}
      <section className="px-4 py-12 bg-gray-50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-8 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl leading-tight">
            {data.titlesSection.title}
          </h2>

          <div className="mb-8">
            <div className="relative mx-auto max-w-4xl group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-2xl transition-all duration-500"></div>
              <Image
                src="https://d33609liqwio9r.cloudfront.net/2025-07-09T17:43:47.227Z-young_team_1000x400.jpg"
                alt={data.titlesSection.imageAlt}
                width={1000}
                height={400}
                className="relative rounded-2xl object-cover w-full h-48 sm:h-64 md:h-80 lg:h-96 border border-purple-400/30 hover:border-purple-300/50 transition-all duration-500"
              />
            </div>
          </div>

          <div className="mx-auto max-w-3xl space-y-6">
            <p className="text-base text-gray-600 sm:text-lg md:text-xl leading-relaxed">
              {data.titlesSection.description1}
            </p>
            <p className="text-sm text-gray-500 sm:text-base leading-relaxed">
              {data.titlesSection.description2}
            </p>
          </div>
        </div>
      </section>

      {/* Why KLUGSYS Section */}
      <section className="py-12 bg-white relative overflow-hidden">
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left side - Text */}
            <div className="text-left">
              <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl lg:text-6xl leading-tight">
                {data.whyKlugsys.title}
                <br />
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
                  {data.whyKlugsys.highlight}
                </span>
              </h2>
            </div>

            {/* Right side - Cards Grid */}
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Total Ownership Card */}
              <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 border-0 transition-all duration-500 rounded-xl group hover:scale-105">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 group-hover:scale-110 transition-transform duration-300">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-gray-900">{data.whyKlugsys.cards.totalOwnership.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {data.whyKlugsys.cards.totalOwnership.description}
                  </p>
                </CardContent>
              </Card>

              {/* Work that Actually Matters Card */}
              <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 border-0 transition-all duration-500 rounded-xl group hover:scale-105">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 group-hover:scale-110 transition-transform duration-300">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-gray-900">{data.whyKlugsys.cards.workMatters.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {data.whyKlugsys.cards.workMatters.description}
                  </p>
                </CardContent>
              </Card>

              {/* Freedom to Build Card */}
              <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 border-0 transition-all duration-500 rounded-xl group hover:scale-105">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 group-hover:scale-110 transition-transform duration-300">
                    <Rocket className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-gray-900">{data.whyKlugsys.cards.freedomToBuild.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {data.whyKlugsys.cards.freedomToBuild.description}
                  </p>
                </CardContent>
              </Card>

              {/* Global Work Card */}
              <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 border-0 transition-all duration-500 rounded-xl group hover:scale-105">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 group-hover:scale-110 transition-transform duration-300">
                    <Globe className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-gray-900">{data.whyKlugsys.cards.globalWork.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {data.whyKlugsys.cards.globalWork.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="px-4 py-12 bg-gray-50">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Left side - Fortune favours the bold */}
            <div className="lg:col-span-1">
              <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-lg transition-all duration-500"></div>
                <Image
                  src="https://d33609liqwio9r.cloudfront.net/2025-07-09T17:49:27.651Z-group_tall_imag_400x500.jpg"
                  alt={data.gallery.boldImageAlt}
                  fill
                  className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
                />
              </div>
            </div>

            {/* Right side - Photo Grid (2x3) */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 gap-4 h-[400px] lg:h-[500px]">
                {/* Top Row */}
                <div className="relative rounded-2xl overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/15 to-pink-500/15 blur-lg-ge transition-all duration-500"></div>
                  <Image
                    src="https://d33609liqwio9r.cloudfront.net/2025-07-09T17:56:05.381Z-ceharful_group_240x160.jpg"
                    alt={data.gallery.officePhoto1}
                    fill
                    className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
                  />
                </div>

                <div className="relative rounded-2xl overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500/15 to-purple-500/15 blur-lg transition-all duration-500"></div>
                  <Image
                    src="https://d33609liqwio9r.cloudfront.net/2025-07-09T17:59:12.152Z-chearful_grouptwo_240x160.jpg"
                    alt={data.gallery.officePhoto2}
                    fill
                    className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
                  />
                </div>

                {/* Middle Row */}
                <div className="relative rounded-2xl overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/15 to-pink-500/15 blur-lg transition-all duration-500"></div>
                  <Image
                    src="https://d33609liqwio9r.cloudfront.net/2025-07-09T18:00:53.038Z-chearful_grow_three_240x160.jpg"
                    alt={data.gallery.officePhoto3}
                    fill
                    className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
                  />
                </div>

                <div className="relative rounded-2xl overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500/15 to-purple-500/15 blur-lg transition-all duration-500"></div>
                  <Image
                    src="https://d33609liqwio9r.cloudfront.net/2025-07-09T18:02:54.579Z-chearful_group_four_240x160.jpg"
                    alt={data.gallery.officePhoto4}
                    fill
                    className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
                  />
                </div>

                {/* Bottom Row */}
                <div className="relative rounded-2xl overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/15 to-pink-500/15 blur-lg transition-all duration-500"></div>
                  <Image
                    src="https://d33609liqwio9r.cloudfront.net/2025-07-09T18:05:06.673Z-team_photo_240x160.jpg"
                    alt={data.gallery.officePhoto5}
                    fill
                    className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
                  />
                </div>

                <div className="relative rounded-2xl overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500/15 to-purple-500/15 blur-lg transition-all duration-500"></div>
                  <Image
                    src="https://d33609liqwio9r.cloudfront.net/2025-07-09T18:06:56.153Z-young_team_1_240x160.jpg"
                    alt={data.gallery.officePhoto6}
                    fill
                    className="relative object-cover border border-purple-400/30 rounded-2xl hover:border-purple-300/50 transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Current Opportunities Section */}
      <section className="px-4 py-12 bg-white">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h1 className="mb-6 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl leading-tight">
              {data.opportunities.title}
            </h1>

            <p className="mb-12 text-base text-gray-600 leading-relaxed max-w-3xl mx-auto sm:text-lg">
              {data.opportunities.description}
            </p>

            <div className="mb-8 text-left max-w-2xl mx-auto">
              <h2 className="mb-6 text-2xl font-semibold text-gray-900">{data.opportunities.currentOpenings.title}</h2>

              <div className="space-y-4 text-gray-600 leading-relaxed text-sm sm:text-base">
                <p>{data.opportunities.currentOpenings.description1}</p>
                <p>{data.opportunities.currentOpenings.description2}</p>
              </div>

              <div className="text-center mt-8">
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-full font-semibold text-base shadow-xl hover:shadow-purple-500/30 transition-all duration-500 group">
                  {data.opportunities.currentOpenings.button}{" "}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </div>
            </div>

            <blockquote className="text-lg italic text-gray-500 font-medium">
              {data.opportunities.quote}
            </blockquote>
          </div>
        </div>
      </section>

      {/* Hero Card + Newsletter Section */}
      <section className="px-6 py-20 bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 relative overflow-hidden">
        <div className="relative mx-auto max-w-5xl">
          {/* Hero Card */}
          <div className="mb-20">
            <Card className="bg-white/10 backdrop-blur-2xl border border-purple-400/30 shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 rounded-3xl group hover:scale-105">
              <CardContent className="p-10 md:p-16">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="text-left">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                      {data.heroCard.title}
                    </h2>
                    <p className="text-gray-200 text-xl">{data.heroCard.description}</p>
                  </div>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-10 py-4 rounded-full font-semibold text-lg shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 group/btn"
                  >
                    {data.heroCard.button}{" "}
                    <ArrowRight className="ml-3 h-5 w-5 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Newsletter Section */}
          <div className="text-center">
            <h3 className="text-3xl font-bold text-white mb-4">{data.newsletter.title}</h3>
            <p className="text-gray-300 mb-10 text-lg">{data.newsletter.description}</p>

            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <Input
                type="email"
                placeholder={data.newsletter.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/10 border-purple-400/30 text-white placeholder:text-gray-300 focus:border-purple-300/50 rounded-full px-8 py-4 text-lg backdrop-blur-xl"
              />
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-10 py-4 rounded-full font-semibold text-lg shadow-2xl hover:shadow-purple-500/30 transition-all duration-500">
                {data.newsletter.button}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
