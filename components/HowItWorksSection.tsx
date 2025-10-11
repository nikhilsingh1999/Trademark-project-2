"use client"

import { useState } from "react"
import {
  Target,
  CheckCircle,
  Phone,
  Shield,
  ArrowRight,
  Clock,
  ChevronRight,
  Zap,
  X,
  AlertTriangle,
  IndianRupee,
  FileX,
  Frown,
  Smile,
  TrendingUp,
  Sparkles,
  ArrowUpDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const howItWorksSteps = [
  {
    step: "01",
    title: "Choose a Service",
    description: "Select the legal service that best fits your business needs from our comprehensive range.",
    detailedDescription:
      "Browse through our extensive catalog of legal services, compare features, and select the perfect solution for your business requirements.",
    icon: <Target className="w-8 h-8" />,
    time: "2 mins",
    features: ["100+ Services Available", "Expert Recommendations", "Instant Quotes"],
  },
  {
    step: "02",
    title: "Fill the Form",
    description: "Provide your details through our simple and secure online form process.",
    detailedDescription:
      "Complete our user-friendly form with your business details. Our secure system ensures your information is protected.",
    icon: <CheckCircle className="w-8 h-8" />,
    time: "5 mins",
    features: ["Secure Data Handling", "Auto-Save Progress", "Mobile Friendly"],
  },
  {
    step: "03",
    title: "Get a Call Back",
    description: "Our expert consultants will contact you to discuss your requirements in detail.",
    detailedDescription:
      "Within 30 minutes, our certified experts will call you to understand your specific needs and provide personalized guidance.",
    icon: <Phone className="w-8 h-8" />,
    time: "30 mins",
    features: ["Certified Experts", "Free Consultation", "Personalized Advice"],
  },
  {
    step: "04",
    title: "We File for You",
    description: "Sit back and relax while our team handles all the paperwork and legal formalities.",
    detailedDescription:
      "Our experienced team takes care of all documentation, government filings, and follow-ups until completion.",
    icon: <Shield className="w-8 h-8" />,
    time: "7-15 days",
    features: ["Complete Documentation", "Government Filing", "Regular Updates"],
  },
]

const comparisonData = [
  {
    aspect: "Service Charges",
    traditional: {
      icon: <IndianRupee className="w-6 h-6" />,
      title: "Heavy Service Fees",
      description: "₹5,000 - ₹25,000 in service charges",
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    ourWay: {
      icon: <IndianRupee className="w-6 h-6" />,
      title: "Zero Service Charges",
      description: "Pay only government fees",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
  },
  {
    aspect: "Processing Time",
    traditional: {
      icon: <Clock className="w-6 h-6" />,
      title: "Slow & Delayed",
      description: "30-60 days with multiple follow-ups",
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    ourWay: {
      icon: <Zap className="w-6 h-6" />,
      title: "Lightning Fast",
      description: "7-15 days with real-time updates",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
  },
  {
    aspect: "Documentation",
    traditional: {
      icon: <FileX className="w-6 h-6" />,
      title: "Complex Paperwork",
      description: "Confusing forms and manual processes",
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    ourWay: {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Digital & Simple",
      description: "Online forms with guided assistance",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
  },
  {
    aspect: "Expert Support",
    traditional: {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "Limited Guidance",
      description: "Basic support with extra charges",
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    ourWay: {
      icon: <Shield className="w-6 h-6" />,
      title: "24/7 Expert Help",
      description: "Dedicated experts at every step",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
  },
]

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)
 const [activeCard, setActiveCard] = useState(null);

  return (
    <div className="py-12 sm:py-16 lg:py-10 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-slate-100/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
      <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-to-br from-[#FFC24F]/10 to-[#1B4061]/5 rounded-full blur-3xl opacity-60 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-to-br from-[#1B4061]/10 to-[#FFC24F]/5 rounded-full blur-3xl opacity-60 -z-10"></div>

     

      <div className=" px-4 sm:px-6 lg:px-32">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FFC24F]/20 to-[#1B4061]/20 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-4 sm:mb-6 border border-[#FFC24F]/30">
            <Zap className="h-4 sm:h-5 w-4 sm:w-5 text-[#1B4061]" />
            <span className="text-xs sm:text-sm font-bold text-[#1B4061] tracking-wide">Our 4 steps process</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold font-poppins  text-deep-blue mb-4 sm:mb-6 leading-none px-4">
            Your Legal Journey Made Simple
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed px-4">
            Experience the <span className="font-bold text-[#1B4061]">fastest and most affordable</span> way to handle
            your legal requirements with our revolutionary 4-step process
          </p>
        </div>
         
        {/* Step Navigation Bar */}
       <div className="mb-12 sm:mb-16">
          <div className="">
            <div className=" ">
              <div className="flex items-center">
                {howItWorksSteps.map((step, index) => (
                  <div key={index} className="flex items-center" style={{ flex: index === howItWorksSteps.length - 1 ? '0 0 auto' : '1' }}>
                    {/* Step Circle */}
                    <button
                      onClick={() => setActiveStep(index)}
                      className="relative flex flex-col items-center group transition-all duration-300"
                    >
                      <div
                        className={`lg:w-14 lg:h-14 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-sm sm:text-base transition-all duration-300 ${
                          activeStep === index
                            ? 'bg-gradient-to-r from-[#FFC24F] to-[#FFC24F]/80 text-[#1B4061] shadow-lg shadow-[#FFC24F]/30 scale-110'
                            : activeStep > index
                            ? 'bg-[#1B4061] text-white'
                            : 'bg-gray-200 text-gray-500 group-hover:bg-[#FFC24F]/30 group-hover:text-[#1B4061]'
                        }`}
                      >
                        {activeStep > index ? (
                          <CheckCircle className="lg:w-10 lg:h-10 sm:w-6 sm:h-6" />
                        ) : (
                          step.step
                        )}
                      </div>
                      
                      {/* Step Label - Hidden on mobile */}
                      <span className={`hidden sm:block mt-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                        activeStep === index ? 'text-[#1B4061]' : 'text-gray-500'
                      }`}>
                        Step {step.step}
                      </span>
                    </button>

                    {/* Arrow Connector */}
                    {index < howItWorksSteps.length - 1 && (
                      <div className="flex items-center flex-1 px-3 sm:px-6">
                        <div className={`h-0.5 sm:h-1 flex-1 rounded-full transition-all duration-500 ${
                          activeStep > index
                            ? 'bg-gradient-to-r from-[#1B4061] to-[#FFC24F]'
                            : 'bg-gray-200'
                        }`}></div>
                        <ChevronRight className={`w-4 h-4 sm:w-5 sm:h-5 mx-2 flex-shrink-0 transition-colors ${
                          activeStep > index ? 'text-[#FFC24F]' : 'text-gray-300'
                        }`} />
                        <div className={`h-0.5 sm:h-1 flex-1 rounded-full transition-all duration-500 ${
                          activeStep > index
                            ? 'bg-gradient-to-r from-[#FFC24F] to-[#1B4061]'
                            : 'bg-gray-200'
                        }`}></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

 


        {/* Steps Section - Moved to Top */}
        <div className="relative mb-16 sm:mb-20">
         

          {/* Desktop Timeline */}
          <div className="hidden lg:block absolute top-32 left-0 right-0 h-1 bg-gradient-to-r from-[#1B4061]/20 via-[#FFC24F]/40 to-[#1B4061]/20 rounded-full"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-16">
            {howItWorksSteps.map((step, index) => (
              <div key={index} className="relative group cursor-pointer" onMouseEnter={() => setActiveStep(index)}>
                {/* Mobile Timeline */}
                {index < howItWorksSteps.length - 1 && (
                  <div className="sm:hidden absolute left-8 top-20 w-0.5 h-16 bg-gradient-to-b from-[#1B4061] to-[#FFC24F] opacity-30"></div>
                )}

                <div
                  className={`bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border-2 ${
                    activeStep === index
                      ? "border-[#FFC24F] shadow-[#FFC24F]/20 -translate-y-2 scale-105"
                      : "border-white/50 hover:border-[#FFC24F]/50 hover:-translate-y-1"
                  }`}
                >
                  {/* Step Number and Icon */}
                  <div className="relative mb-6">
                    <div
                      className={`w-16 sm:w-20 h-16 sm:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 ${
                        activeStep === index
                          ? "bg-gradient-to-r from-[#FFC24F] to-[#FFC24F]/80 shadow-xl shadow-[#FFC24F]/30"
                          : "bg-gradient-to-r from-deep-blue to-[#1B4061]/80 group-hover:from-[#FFC24F] group-hover:to-[#FFC24F]/80"
                      }`}
                    >
                      <div
                        className={`transition-colors duration-300 ${
                          activeStep === index ? "text-[#1B4061]" : "text-white group-hover:text-[#1B4061]"
                        }`}
                      >
                        {step.icon}
                      </div>
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-r from-[#FFC24F] to-[#FFC24F]/80 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-[#1B4061] font-bold text-xs sm:text-sm">{step.step}</span>
                    </div>
                  </div>

                  {/* Time Badge */}
                  <div className="inline-flex items-center gap-1 bg-[#1B4061]/10 px-3 py-1 rounded-full mb-4">
                    <Clock className="w-3 h-3 text-[#1B4061]" />
                    <span className="text-xs font-semibold text-[#1B4061]">{step.time}</span>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#1B4061] mb-3 group-hover:text-[#1B4061]/90 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {activeStep === index ? step.detailedDescription : step.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {step.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-xs text-slate-600">
                        <CheckCircle className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Desktop Arrow */}
                {index < howItWorksSteps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-[#FFC24F]">
                      <ArrowRight className="w-4 h-4 text-[#1B4061]" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Traditional vs Our Way Comparison - Moved to Bottom */}
            <div className="w-full bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12 sm:py-16 lg:py-20">
      <div className="  lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 px-5 py-2.5 rounded-full mb-5 border border-blue-200 shadow-sm">
            <ArrowRight className="h-5 w-5 text-deep-blue" />
            <span className="text-sm font-bold text-deep-blue tracking-wide">WHY CHOOSE US?</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-poppins font-bold text-deep-blue  mb-6 leading-tight">
            Traditional vs Our Smart Solution
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            See the dramatic difference between <span className="font-semibold text-gray-700">old methods</span> and our{" "}
            <span className="font-semibold text-green-600">modern approach</span>
          </p>
        </div>

        {/* Two Card Layout - Responsive */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
          {/* CONS Card - Traditional Services */}
          <div 
            className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-6 sm:p-8 border-2 border-gray-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
            onMouseLeave={() => setActiveCard(null)}
          >
            {/* Card Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6 pb-4 border-b-2 border-gray-300">
              <div className="p-3 bg-gray-600 rounded-2xl shadow-lg">
                <X className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800">Traditional Legal Services</h3>
                <p className="text-sm text-gray-600 font-medium mt-1">Expensive • Slow • Complicated</p>
              </div>
            </div>

            {/* Cons List */}
            <div className="space-y-3">
              {comparisonData.map((item, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-lg p-3 sm:p-4 border-l-4 border-gray-400 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-start gap-2 sm:gap-3">
                    <X className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-800 text-sm sm:text-base mb-1">{item.traditional.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{item.traditional.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Card Footer */}
            <div className="mt-6 p-4 bg-gray-200 rounded-xl border border-gray-300">
              <p className="text-center text-gray-700 font-semibold text-sm sm:text-base">
                ❌ Outdated, expensive, and time-consuming
              </p>
            </div>
          </div>

          {/* PROS Card - Our Solution */}
          <div 
            className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-6 sm:p-8 border-2 border-green-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
            onMouseLeave={() => setActiveCard(null)}
          >
            {/* Card Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6 pb-4 border-b-2 border-green-200">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl shadow-lg">
                <Smile className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-green-700">Our Smart Solution</h3>
                <p className="text-sm text-green-600 font-medium mt-1">Free • Fast • Simple</p>
              </div>
            </div>

            {/* Pros List */}
            <div className="space-y-3">
              {comparisonData.map((item, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-lg p-3 sm:p-4 border-l-4 border-green-400 shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-start gap-2 sm:gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-green-700 text-sm sm:text-base mb-1">{item.ourWay.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{item.ourWay.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Card Footer */}
            <div className="mt-6 p-4 bg-gradient-to-r from-green-200 to-emerald-200 rounded-xl border border-green-300">
              <p className="text-center text-green-800 font-semibold text-sm sm:text-base">
                ✅ Modern, efficient, and user-friendly
              </p>
            </div>
          </div>
        </div>

        
       
      </div>
    </div>
      </div>
    </div>
  )
}
