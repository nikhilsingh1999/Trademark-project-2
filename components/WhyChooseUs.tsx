"use client";

import { IndianRupee, FileCheck, Headphones, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function TrademarkFilingSection() {
  return (
    <section className="bg-deep-blue text-white py-16 ">
      <div className=" px-4 sm:px-6 lg:px-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            Why Choose Trademark Filing?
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
  <div className="bg-[linear-gradient(181.75deg,hsla(0,0%,44%,0.3)-57.28%,rgba(17,39,60,0.3)97.45%)] rounded-2xl sm:p-8 border-dark-blue border-t-2 border-r-2">
  <h3 className="text-2xl sm:text-3xl font-bold text-center ">
    Our Trusted Partners
  </h3>

<div className="overflow-hidden py-2">
  <div className="flex w-max animate-infinite-scroll">
    {/* Duplicate your icons twice for seamless loop */}
    {[...Array(2)].map((_, i) => (
      <div key={i} className="flex gap-12">
        <Image src="/g_logo.png" alt="VRPay" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/icons8-hp-48.png" alt="HP" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/icons8-intel-24.png" alt="Intel" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/icons8-phone-pe-48.png" alt="PhonePe" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/g_logo.png" alt="VRPay" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/icons8-hp-48.png" alt="HP" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/icons8-intel-24.png" alt="Intel" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/icons8-phone-pe-48.png" alt="PhonePe" width={60} height={30} className="w-12 sm:w-16" />
           <Image src="/g_logo.png" alt="VRPay" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/icons8-hp-48.png" alt="HP" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/icons8-intel-24.png" alt="Intel" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/icons8-phone-pe-48.png" alt="PhonePe" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/g_logo.png" alt="VRPay" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/icons8-hp-48.png" alt="HP" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/icons8-intel-24.png" alt="Intel" width={60} height={30} className="w-12 sm:w-16" />
        <Image src="/icons8-phone-pe-48.png" alt="PhonePe" width={60} height={30} className="w-12 sm:w-16" />
        {/* Add the rest of your icons here */}
      </div>
    ))}
  </div>
</div>

</div>

      </div>
    </section>
  );
}
