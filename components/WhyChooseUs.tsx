"use client";

import { IndianRupee, FileCheck, Headphones, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function TrademarkFilingSection() {
   const logos = [
    "/ama.png",
    "/google.png",
    "/g_logo.png",
    "/icons8-hp-48.png",
    "/icons8-phone-pe-48.png",
    "/ama.png",
    "/google.png",
    "/g_logo.png",
    "/icons8-hp-48.png",
    "/icons8-phone-pe-48.png",
  ];

  return (
    <section className="bg-deep-blue text-white py-16 ">
      <div className=" px-4 sm:px-6 lg:px-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Why Choose Legal Dhara ?
          </h2>
          <Button className="bg-brand-orange hover:bg-orange-600 text-gray-800 px-6 py-3 rounded-lg font-semibold w-full sm:w-auto">
            Get Started
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Left - Benefits */}
          <div className="bg-[linear-gradient(181.75deg,hsla(0,0%,44%,0.3)-57.28%,rgba(17,39,60,0.3)97.45%)] rounded-2xl p-6 sm:p-8 border-dark-blue border-t-2 border-r-2">
            <div className="space-y-6">
              {[
                { icon: IndianRupee, text: "Affordable" },
                { icon: FileCheck, text: "Compliance Ensured" },
                { icon: Headphones, text: "Industry Experts" },
                { icon: Clock, text: "On-time Service" },
              ].map(({ icon: Icon, text }, i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className="bg-slate-600 rounded-full p-3">
                    <Icon className="h-6 w-6 text-brand-orange" />
                  </div>
                  <span className="text-lg sm:text-xl font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Certifications */}
          <div className="bg-[linear-gradient(181.75deg,hsla(0,0%,44%,0.3)-57.28%,rgba(17,39,60,0.3)97.45%)] rounded-2xl p-6 sm:p-8 border-dark-blue border-t-2 border-r-2">
            <h3 className="text-2xl sm:text-3xl font-bold mb-8 leading-tight">
              Obtain Authorization from
              <br />
              Government Regulatory Authorities
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 place-items-center">
              {[
                "/assets/ISO.png",
                "/assets/FSSAI.webp",
                "/assets/MSME.png",
                "/assets/IP.jpg",
              ].map((src, i) => (
                <div
                  key={i}
                  className="bg-white rounded-full w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center"
                >
                  {/* Use next/image for better performance */}
                  <Image
                    src={src}
                    alt={`Certification ${i + 1}`}
                    width={96}
                    height={96}
                    className="object-contain w-16 h-16 sm:w-24 sm:h-24"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trusted Partners */}
    <div className="relative overflow-hidden bg-[linear-gradient(181.75deg,hsla(0,0%,44%,0.3)-57.28%,rgba(17,39,60,0.3)97.45%)] 
                    rounded-2xl sm:p-8 p-4 border-dark-blue border-t-2 border-r-2">
      <h3 className="text-2xl sm:text-3xl font-bold text-center text-white mb-6">
        Our Trusted Partners
      </h3>

      {/* left blurry gradient fade */}
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#071B34] to-transparent 
                      backdrop-blur-sm z-10 pointer-events-none"></div>

      {/* right blurry gradient fade */}
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#071B34] to-transparent 
                      backdrop-blur-sm z-10 pointer-events-none"></div>

      {/* marquee container */}
      <div className="overflow-hidden">
        <div className="flex w-max animate-scroll gap-12">
          {[...logos, ...logos].map((logo, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center min-w-[120px] h-[80px] 
                        rounded-xl shadow-md hover:shadow-2xl transform hover:scale-110 
                        transition-all duration-300"
            >
              <Image
                src={logo}
                alt={`Partner ${idx}`}
                width={90}
                height={60}
                className="object-contain p-2"
              />
            </div>
          ))}
        </div>
      </div>
    </div>

      </div>
    </section>
  );
}
