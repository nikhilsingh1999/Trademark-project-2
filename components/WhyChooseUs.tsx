import { IndianRupee, FileCheck, Headphones, Clock, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Component() {
  return (
    <section className="bg-deep-blue text-white py-16 px-4">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 md:mb-0">Why Choose Trademark Filing?</h2>
          <Button className="bg-brand-orange hover:bg-orange-600 text-gray-800 px-6 py-3 rounded-lg font-semibold">
            Get Started
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Left Side - Benefits */}
          <div className="bg-slate-700/50 rounded-2xl p-8 border-dark-blue border-t-2 border-r-2">
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="bg-slate-600 rounded-full p-3">
                  <IndianRupee className="h-6 w-6 text-brand-orange" />
                </div>
                <span className="text-xl font-medium">Affordable</span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-slate-600 rounded-full p-3">
                  <FileCheck className="h-6 w-6 text-brand-orange" />
                </div>
                <span className="text-xl font-medium">Compliance Ensured</span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-slate-600 rounded-full p-3">
                  <Headphones className="h-6 w-6 text-brand-orange" />
                </div>
                <span className="text-xl font-medium">Industry Experts</span>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-slate-600 rounded-full p-3">
                  <Clock className="h-6 w-6 text-brand-orange" />
                </div>
                <span className="text-xl font-medium">On-time Service</span>
              </div>
            </div>
          </div>

          {/* Right Side - Certifications */}
          <div className="bg-slate-700/50 rounded-2xl p-8  border-dark-blue border-t-2 border-r-2 "
               >
            <h3 className="text-3xl font-bold mb-8 leading-tight">
              Obtain Authorization from
              <br />
              Government Regulatory Authorities
            </h3>

            <div className="grid grid-cols-4 gap-6">
              {/* ISO Certification */}
              <div className="bg-white rounded-full w-24 h-24 flex items-center justify-center">
                 <img
    src="/assets/ISO.png" // Update path as needed
    alt="ISO Certified"
    className="w-24 h-24 object-contain"
  />
              </div>

              {/* FSSAI */}
              <div className="bg-white rounded-full w-24 h-24 flex items-center justify-center">
                 <img
    src="/assets/FSSAI.webp" // Update path as needed
    alt="ISO Certified"
    className="w-24 h-24 object-contain"
  />
              </div>

              {/* Government of India */}
              <div className="bg-white rounded-full w-24 h-24 flex items-center justify-center">
                 <img
    src="/assets/MSME.png" // Update path as needed
    alt="ISO Certified"
    className="w-24 h-24 object-contain"
  />
              </div>

              {/* IP India */}
              <div className="bg-white rounded-full w-24 h-24 flex items-center justify-center">
                <img
    src="/assets/IP.jpg" // Update path as needed
    alt="ISO Certified"
    className="w-24 h-24 object-contain"
  />
              </div>
            </div>
          </div>
        </div>

        {/* Trusted Partners Section */}
        <div className="bg-slate-700/50 rounded-2xl p-8 border border-slate-600">
          <h3 className="text-3xl font-bold text-center mb-8">Our Trusted Partners</h3>

        <div className="w-full max-w-[600px] overflow-hidden mx-auto py-6">
      <div className="flex animate-scroll whitespace-nowrap gap-12">
        {/* Repeat logos twice for seamless scroll */}
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex gap-12">
            <Image src="/g_logo.png" alt="VRPay" width={60} height={30} />
            <Image src="/icons8-hp-48.png" alt="Brand A" width={60} height={30} />
            <Image src="/icons8-intel-24.png" alt="Lightning" width={60} height={30} />
            <Image src="/icons8-phone-pe-48.png" alt="HP" width={60} height={30} />
          </div>
        ))}
      </div>
    </div>
        </div>
      </div>
    </section>
  )
}
