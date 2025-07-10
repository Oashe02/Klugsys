// "use client"

// import { MapPin, Mail, Phone, Clock, ChevronRight, User, Building, ArrowRight } from "lucide-react"
// import { Card, CardContent } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import Image from "next/image"
// import { useState } from "react"

// export default function ContactPage() {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     businessEmail: "",
//     phone: "",
//     companyName: "",
//     industry: "",
//     projectDescription: "",
//   })

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     console.log("Form submitted:", formData)
//   }

//   const handleChange = (field, value) => {
//     setFormData((prev) => ({ ...prev, [field]: value }))
//   }

//   return (
//     <div className="min-h-screen">
//       {/* Header Section */}
//       <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-20 px-4">
//         <div className="absolute inset-0 opacity-10">
//           <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
//           <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
//         </div>
//         <div className="relative mx-auto max-w-4xl text-center">
//           <h1 className="mb-6 text-5xl font-bold text-white md:text-6xl lg:text-7xl">Contact Us</h1>
//           <div className="flex items-center justify-center gap-2 text-lg">
//             <span className="text-gray-300">Home</span>
//             <ChevronRight className="h-5 w-5 text-purple-400" />
//             <span className="text-purple-400 font-medium">Contact Us</span>
//           </div>
//         </div>
//       </section>

//       {/* Contact Info */}
//       <section className="py-20 px-4 bg-gray-50">
//         <div className="mx-auto max-w-6xl">
//           <div className="text-center mb-16">
//             <div className="flex items-center justify-center gap-2 mb-6">
//               <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
//               <span className="text-purple-600 font-semibold text-lg tracking-wide uppercase">Quick Contact Info</span>
//             </div>
//             <h2 className="text-4xl font-bold text-gray-900 md:text-5xl">Contact Information</h2>
//           </div>

//           <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
//             <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 border-0 group hover:-translate-y-2">
//               <CardContent className="p-8 text-center">
//                 <div className="mb-6 flex justify-center">
//                   <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
//                     <MapPin className="h-10 w-10 text-white" />
//                   </div>
//                 </div>
//                 <h3 className="mb-4 text-xl font-bold text-gray-900">Location</h3>
//                 <p className="text-gray-600 leading-relaxed">
//                   KLUGSYS UG, Aachen, Germany
//                 </p>
//               </CardContent>

//             </Card>

//             <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 border-0 group hover:-translate-y-2 delay-300">
//               <CardContent className="p-8 text-center">
//                 <div className="mb-6 flex justify-center">
//                   <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
//                     <Mail className="h-10 w-10 text-white" />
//                   </div>
//                 </div>
//                 <h3 className="mb-4 text-xl font-bold text-gray-900">Email us</h3>
//                 <p className="text-gray-600">info@KLUGSYS.com</p>
//               </CardContent>
//             </Card>

//             <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 border-0 group hover:-translate-y-2 delay-500">
//               <CardContent className="p-8 text-center">
//                 <div className="mb-6 flex justify-center">
//                   <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-pink-600 to-purple-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
//                     <Phone className="h-10 w-10 text-white" />
//                   </div>
//                 </div>
//                 <h3 className="mb-4 text-xl font-bold text-gray-900">Free Call</h3>
//                 <p className="text-gray-600">+49 172 2773241</p>
//               </CardContent>

//             </Card>

//             <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 border-0 group hover:-translate-y-2 delay-700">
//               <CardContent className="p-8 text-center">
//                 <div className="mb-6 flex justify-center">
//                   <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-pink-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
//                     <Clock className="h-10 w-10 text-white" />
//                   </div>
//                 </div>
//                 <h3 className="mb-4 text-xl font-bold text-gray-900">Opening hour</h3>
//                 <p className="text-gray-600">Mon to Fri: 09AM - 05PM<br />Saturday & Sunday: Closed</p>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </section>

//       {/* Get in Touch */}
//       <section className="py-20 px-4 bg-white">
//         <div className="mx-auto max-w-7xl">
//           <div className="grid gap-16 lg:grid-cols-2 items-start">
//             <div className="relative">
//               <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white p-8">
//                 <Image
//                   src="https://d33609liqwio9r.cloudfront.net/2025-07-10T11:32:38.890Z-consulting-thumb1-1.png"
//                   alt="AI-powered contact"
//                   width={500}
//                   height={600}
//                   className="relative object-cover w-full h-[500px] lg:h-[600px] rounded-2xl"
//                 />
//                 <div className="absolute inset-8 flex items-center justify-center bg-black/50 rounded-2xl" />
//               </div>
//             </div>

//             <div className="space-y-8">
//               <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">Get In Touch!</h2>
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="grid gap-6 md:grid-cols-2">
//                   <InputWithIcon icon={<User />} id="fullName" placeholder="Your name" value={formData.fullName} onChange={(e) => handleChange("fullName", e.target.value)} />
//                   <InputWithIcon icon={<Mail />} id="businessEmail" placeholder="Email Address" value={formData.businessEmail} onChange={(e) => handleChange("businessEmail", e.target.value)} />
//                 </div>

//                 <div className="grid gap-6 md:grid-cols-2">
//                   <InputWithIcon icon={<Phone />} id="phone" placeholder="Phone Number" value={formData.phone} onChange={(e) => handleChange("phone", e.target.value)} />
//                   <Select onValueChange={(value) => handleChange("industry", value)}>
//                     <SelectTrigger className="py-4 border-gray-200 rounded-xl bg-gray-50">
//                       <SelectValue placeholder="Select Subject" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {["General Inquiry", "Technical Support", "Sales", "Partnership", "Careers", "AI Agents", "Custom Software", "Immersive Experiences"].map((item) => (
//                         <SelectItem key={item} value={item.toLowerCase().replace(/ /g, "-")}>{item}</SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 <InputWithIcon icon={<Building />} id="companyName" placeholder="Company name" value={formData.companyName} onChange={(e) => handleChange("companyName", e.target.value)} />
//                 <Textarea id="projectDescription" placeholder="How can we help you? feel free to get in touch!*" value={formData.projectDescription} onChange={(e) => handleChange("projectDescription", e.target.value)} className="min-h-[140px] bg-gray-50" required />
//                 <Button type="submit" className="bg-gray-800 hover:bg-gray-900 text-white font-semibold py-4 px-8 rounded-full">Submit Message</Button>
//               </form>

//               <div className="space-y-4 text-sm text-gray-600 mt-8">
//                 <p>We typically respond within one business day. Feel free to also engage with Hayy.AI, our voice assistant, on this page to ask questions or schedule a call instantly.</p>
//                 <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200">
//                   <h4 className="font-semibold text-gray-900 mb-2">Do you prefer direct conversation?</h4>
//                   <p className="text-purple-600 font-medium">Email: info@KLUGSYS.com</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Final CTA Section */}
//       <section className="relative px-4 pb-0 overflow-hidden min-h-[480px]">
//         <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
//           <div className="absolute top-0 right-0 w-full h-full overflow-hidden">
//             <svg viewBox="0 0 1440 180" className="w-full h-auto" preserveAspectRatio="none">
//               <path d="M0,0 L580,0 Q600,0 600,20 L600,25 Q600,45 620,45 L880,45 Q900,45 900,65 L900,70 Q900,90 920,90 L1180,90 Q1200,90 1200,110 L1200,115 Q1200,135 1220,135 L1440,135 L1440,0 Z" fill="white" />
//             </svg>
//           </div>
//         </div>

//         <div className="relative mx-auto max-w-7xl pt-4 pb-0 z-10">
//           <div className="grid gap-6 lg:grid-cols-2 items-end min-h-[480px]">
//             <div className="space-y-6 relative z-10 pb-10">
//               <div className="flex items-center gap-3">
//                 <div className="w-12 h-0.5 bg-white"></div>
//                 <span className="text-white/80 font-medium tracking-wider uppercase text-sm">GET STARTED</span>
//               </div>
//               <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">Let’s Build the Future. <span className="block">Together.</span></h2>
//               <p className="text-white/80 text-lg leading-relaxed">
//                 Ready to explore how truly autonomous AI agents, robust custom software, or immersive experiences can redefine your business?
//                 Connect directly with our founders for a strategic discovery call. Share your goals and challenges, and we’ll craft a solution that drives real, measurable impact.
//               </p>
//               <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-4 rounded-full shadow-lg">Contact us <ArrowRight className="ml-2 h-5 w-5" /></Button>
//             </div>

//             <div className="relative flex justify-center lg:justify-end">
//               <div className="relative z-10 flex items-end h-full">
//                 <Image
//                   src="https://d33609liqwio9r.cloudfront.net/2025-07-10T11:34:15.003Z-footer-thumb1-1.png"
//                   alt="AI Robot Character"
//                   width={750}
//                   height={1100}
//                   className="object-contain w-full max-w-lg lg:max-w-2xl h-auto"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }

// const InputWithIcon = ({ icon, id, placeholder, value, onChange }) => (
//   <div className="relative">
//     <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">{icon}</div>
//     <Input
//       id={id}
//       type="text"
//       placeholder={placeholder}
//       value={value}
//       onChange={onChange}
//       className="pl-12 py-4 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-purple-500 shadow-sm bg-gray-50"
//       required
//     />
//   </div>
// )







"use client";

import { MapPin, Mail, Phone, Clock, ChevronRight, User, Building, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function ContactKlugsysPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    businessEmail: "",
    phone: "",
    companyName: "",
    industry: "",
    projectDescription: "",
  });

  const t = useTranslations();
  const data = t.raw("ContactKlugsys");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen" dir={t("locale") === "ar" ? "rtl" : "ltr"}>
      {/* Header Section */}
      <section className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-20 px-4">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl"></div>
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-5xl font-bold text-white md:text-6xl lg:text-7xl">{data.header.title}</h1>
          <div className="flex items-center justify-center gap-2 text-lg">
            <span className="text-gray-300">{data.header.breadcrumbHome}</span>
            <ChevronRight className="h-5 w-5 text-purple-400" />
            <span className="text-purple-400 font-medium">{data.header.breadcrumbContact}</span>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
              <span className="text-purple-600 font-semibold text-lg tracking-wide uppercase">{data.contactInfo.subtitle}</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 md:text-5xl">{data.contactInfo.title}</h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 border-0 group hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                    <MapPin className="h-10 w-10 text-white" />
                  </div>
                </div>
                <h3 className="mb-4 text-xl font-bold text-gray-900">{data.contactInfo.cards.location.title}</h3>
                <p className="text-gray-600 leading-relaxed">{data.contactInfo.cards.location.description}</p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 border-0 group hover:-translate-y-2 delay-300">
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                    <Mail className="h-10 w-10 text-white" />
                  </div>
                </div>
                <h3 className="mb-4 text-xl font-bold text-gray-900">{data.contactInfo.cards.email.title}</h3>
                <p className="text-gray-600">{data.contactInfo.cards.email.description}</p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 border-0 group hover:-translate-y-2 delay-500">
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-pink-600 to-purple-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                    <Phone className="h-10 w-10 text-white" />
                  </div>
                </div>
                <h3 className="mb-4 text-xl font-bold text-gray-900">{data.contactInfo.cards.phone.title}</h3>
                <p className="text-gray-600">{data.contactInfo.cards.phone.description}</p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 border-0 group hover:-translate-y-2 delay-700">
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-pink-600 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                    <Clock className="h-10 w-10 text-white" />
                  </div>
                </div>
                <h3 className="mb-4 text-xl font-bold text-gray-900">{data.contactInfo.cards.hours.title}</h3>
                <p className="text-gray-600">{data.contactInfo.cards.hours.description}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Get in Touch */}
      <section className="py-20 px-4 bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-2 items-start">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white p-8">
                <Image
                  src="https://d33609liqwio9r.cloudfront.net/2025-07-10T11:32:38.890Z-consulting-thumb1-1.png"
                  alt={data.getInTouch.imageAlt}
                  width={500}
                  height={600}
                  className="relative object-cover w-full h-[500px] lg:h-[600px] rounded-2xl"
                />
                <div className="absolute inset-8 flex items-center justify-center bg-black/50 rounded-2xl" />
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">{data.getInTouch.title}</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <InputWithIcon
                    icon={<User />}
                    id="fullName"
                    placeholder={data.getInTouch.form.fullNamePlaceholder}
                    value={formData.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                  />
                  <InputWithIcon
                    icon={<Mail />}
                    id="businessEmail"
                    placeholder={data.getInTouch.form.emailPlaceholder}
                    value={formData.businessEmail}
                    onChange={(e) => handleChange("businessEmail", e.target.value)}
                  />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <InputWithIcon
                    icon={<Phone />}
                    id="phone"
                    placeholder={data.getInTouch.form.phonePlaceholder}
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                  />
                  <Select onValueChange={(value) => handleChange("industry", value)}>
                    <SelectTrigger className="py-4 border-gray-200 rounded-xl bg-gray-50">
                      <SelectValue placeholder={data.getInTouch.form.subjectPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {data.getInTouch.form.subjects.map((item) => (
                        <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <InputWithIcon
                  icon={<Building />}
                  id="companyName"
                  placeholder={data.getInTouch.form.companyPlaceholder}
                  value={formData.companyName}
                  onChange={(e) => handleChange("companyName", e.target.value)}
                />
                <Textarea
                  id="projectDescription"
                  placeholder={data.getInTouch.form.descriptionPlaceholder}
                  value={formData.projectDescription}
                  onChange={(e) => handleChange("projectDescription", e.target.value)}
                  className="min-h-[140px] bg-gray-50"
                  required
                />
                <Button
                  type="submit"
                  className="bg-gray-800 hover:bg-gray-900 text-white font-semibold py-4 px-8 rounded-full"
                >
                  {data.getInTouch.form.submitButton}
                </Button>
              </form>

              <div className="space-y-4 text-sm text-gray-600 mt-8">
                <p>{data.getInTouch.responseInfo}</p>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-200">
                  <h4 className="font-semibold text-gray-900 mb-2">{data.getInTouch.directContact.title}</h4>
                  <p className="text-purple-600 font-medium">{data.getInTouch.directContact.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative px-4 pb-0 overflow-hidden min-h-[480px]">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
          <div className="absolute top-0 right-0 w-full h-full overflow-hidden">
            <svg viewBox="0 0 1440 180" className="w-full h-auto" preserveAspectRatio="none">
              <path d="M0,0 L580,0 Q600,0 600,20 L600,25 Q600,45 620,45 L880,45 Q900,45 900,65 L900,70 Q900,90 920,90 L1180,90 Q1200,90 1200,110 L1200,115 Q1200,135 1220,135 L1440,135 L1440,0 Z" fill="white" />
            </svg>
          </div>
        </div>

        <div className="relative mx-auto max-w-7xl pt-4 pb-0 z-10">
          <div className="grid gap-6 lg:grid-cols-2 items-end min-h-[480px]">
            <div className="space-y-6 relative z-10 pb-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-0.5 bg-white"></div>
                <span className="text-white/80 font-medium tracking-wider uppercase text-sm">{data.cta.subtitle}</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">{data.cta.title}</h2>
              <p className="text-white/80 text-lg leading-relaxed">{data.cta.description}</p>
              <Button
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-4 rounded-full shadow-lg"
              >
                {data.cta.button} <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="relative z-10 flex items-end h-full">
                <Image
                  src="https://d33609liqwio9r.cloudfront.net/2025-07-10T11:34:15.003Z-footer-thumb1-1.png"
                  alt={data.cta.imageAlt}
                  width={750}
                  height={1100}
                  className="object-contain w-full max-w-lg lg:max-w-2xl h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const InputWithIcon = ({ icon, id, placeholder, value, onChange }) => {
  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">{icon}</div>
      <Input
        id={id}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="pl-12 py-4 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-purple-500 shadow-sm bg-gray-50"
        required
      />
    </div>
  );
};
