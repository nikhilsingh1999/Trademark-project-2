"use client"

import { useState } from "react"
import {
  Target,
  CheckCircle,
  Phone,
  Shield,
  ArrowRight,
  Clock,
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
      icon: <Zap className="w-6 h-6" />,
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
      icon: <TrendingUp className="w-6 h-6" />,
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
  const [activeComparison, setActiveComparison] = useState(0)

  return (
    <div className="py-12 sm:py-16 lg:py-10 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-slate-100/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
      <div className="absolute top-0 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-to-br from-[#FFC24F]/10 to-[#1B4061]/5 rounded-full blur-3xl opacity-60 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-gradient-to-br from-[#1B4061]/10 to-[#FFC24F]/5 rounded-full blur-3xl opacity-60 -z-10"></div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 w-4 h-4 bg-[#FFC24F] rounded-full animate-pulse opacity-60"></div>
      <div className="absolute top-60 left-20 w-6 h-6 bg-[#1B4061] rounded-full animate-bounce opacity-40"></div>
      <div className="absolute bottom-40 right-20 w-3 h-3 bg-[#FFC24F] rounded-full animate-ping opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FFC24F]/20 to-[#1B4061]/20 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-4 sm:mb-6 border border-[#FFC24F]/30">
            <Zap className="h-4 sm:h-5 w-4 sm:w-5 text-[#1B4061]" />
            <span className="text-xs sm:text-sm font-bold text-[#1B4061] tracking-wide">STREAMLINED PROCESS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold font-serif  text-deep-blue mb-4 sm:mb-6 leading-none px-4">
            Your Legal Journey Made Simple
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed px-4">
            Experience the <span className="font-bold text-[#1B4061]">fastest and most affordable</span> way to handle
            your legal requirements with our revolutionary 4-step process
          </p>
        </div>

        {/* Steps Section - Moved to Top */}
        <div className="relative mb-16 sm:mb-20">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FFC24F]/20 to-[#1B4061]/20 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-4 sm:mb-6 border border-[#FFC24F]/30">
              <Sparkles className="h-4 sm:h-5 w-4 sm:w-5 text-[#1B4061]" />
              <span className="text-xs sm:text-sm font-bold text-[#1B4061] tracking-wide">STEP-BY-STEP GUIDE</span>
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-5xl font-bold bg-gradient-to-r from-[#1B4061] to-[#1B4061]/80 bg-clip-text text-transparent mb-4 sm:mb-6 leading-tight px-4">
              Our 4 Step Success Formula
            </h3>
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed px-4">
              Follow our proven process that has helped{" "}
              <span className="font-bold text-[#1B4061]">50,000+ businesses</span> achieve their legal goals
              effortlessly
            </p>
          </div>

          {/* Desktop Timeline */}
          <div className="hidden lg:block absolute top-32 left-0 right-0 h-1 bg-gradient-to-r from-[#1B4061]/20 via-[#FFC24F]/40 to-[#1B4061]/20 rounded-full"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-4">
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
        <div className="mb-12 sm:mb-16">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-100 to-green-100 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-4 sm:mb-6 border border-slate-200">
              <ArrowUpDown className="h-4 sm:h-5 w-4 sm:w-5 text-[#1B4061]" />
              <span className="text-xs sm:text-sm font-bold text-[#1B4061] tracking-wide">COMPARISON ANALYSIS</span>
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-deep-blue font-serif mb-4 sm:mb-6 leading-tight px-4">
              Why Choose Our Revolutionary Approach?
            </h3>
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed px-4">
              Compare the <span className="font-bold text-red-600">outdated traditional methods</span> with our{" "}
              <span className="font-bold text-green-600">modern, customer-centric solution</span> and see the dramatic
              difference
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-4 sm:p-8 shadow-2xl border border-white/50">
            {/* Comparison Headers */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8 mb-6 sm:mb-8">
              <div className="lg:col-span-1"></div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Frown className="w-5 sm:w-6 h-5 sm:h-6 text-red-500" />
                  <h4 className="text-lg sm:text-xl font-bold text-red-600">Traditional Legal Services</h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-500">Expensive • Slow • Complicated</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Smile className="w-5 sm:w-6 h-5 sm:h-6 text-green-500" />
                  <h4 className="text-lg sm:text-xl font-bold text-green-600">Our Smart Solution</h4>
                </div>
                <p className="text-xs sm:text-sm text-slate-500">Free • Fast • Simple</p>
              </div>
            </div>

            {/* Comparison Items */}
            <div className="space-y-4 sm:space-y-6">
              {comparisonData.map((item, index) => (
                <div
                  key={index}
                  className={`grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl transition-all duration-300 cursor-pointer ${
                    activeComparison === index
                      ? "bg-gradient-to-r from-[#FFC24F]/10 to-[#1B4061]/10 shadow-lg scale-105"
                      : "hover:bg-slate-50"
                  }`}
                  onClick={() => setActiveComparison(index)}
                >
                  {/* Aspect */}
                  <div className="flex items-center justify-center lg:justify-start">
                    <h5 className="text-base sm:text-lg font-bold text-[#1B4061]">{item.aspect}</h5>
                  </div>

                  {/* Traditional Way */}
                  <div
                    className={`${item.traditional.bgColor} rounded-xl p-3 sm:p-4 border-2 border-red-200 relative overflow-hidden`}
                  >
                    <div className="absolute top-2 right-2">
                      <X className="w-3 sm:w-4 h-3 sm:h-4 text-red-500" />
                    </div>
                    <div className="flex items-start gap-2 sm:gap-3">
                      <div className={`p-1.5 sm:p-2 rounded-lg bg-white ${item.traditional.color}`}>
                        {item.traditional.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h6 className={`font-bold ${item.traditional.color} mb-1 text-sm sm:text-base`}>
                          {item.traditional.title}
                        </h6>
                        <p className="text-xs sm:text-sm text-slate-600">{item.traditional.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Our Way */}
                  <div
                    className={`${item.ourWay.bgColor} rounded-xl p-3 sm:p-4 border-2 border-green-200 relative overflow-hidden`}
                  >
                    <div className="absolute top-2 right-2">
                      <CheckCircle className="w-3 sm:w-4 h-3 sm:h-4 text-green-500" />
                    </div>
                    <div className="flex items-start gap-2 sm:gap-3">
                      <div className={`p-1.5 sm:p-2 rounded-lg bg-white ${item.ourWay.color}`}>{item.ourWay.icon}</div>
                      <div className="flex-1 min-w-0">
                        <h6 className={`font-bold ${item.ourWay.color} mb-1 text-sm sm:text-base`}>
                          {item.ourWay.title}
                        </h6>
                        <p className="text-xs sm:text-sm text-slate-600">{item.ourWay.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Summary */}
            <div className="mt-6 sm:mt-8 text-center bg-gradient-to-r from-[#1B4061] to-[#1B4061]/90 rounded-2xl p-4 sm:p-6 text-white">
              <h4 className="text-lg sm:text-xl font-bold mb-2">🎉 The Amazing Result?</h4>
              <p className="text-[#FFC24F] text-base sm:text-lg font-semibold">
                Save ₹15,000+ and complete your legal work 3x faster with zero hassle!
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        {/* <div className="text-center bg-gradient-to-r from-[#1B4061] to-[#1B4061]/90 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFC24F]/10 to-transparent"></div>
          <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-[#FFC24F]/20 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Ready to Experience the Difference?</h3>
            <p className="text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto text-base sm:text-lg px-4">
              Join thousands of smart businesses who have revolutionized their legal processes with our expert services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-[#FFC24F] to-[#FFC24F]/90 hover:from-[#FFC24F]/90 hover:to-[#FFC24F] text-[#1B4061] px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg shadow-xl hover:shadow-2xl transition-all duration-300 font-bold hover:scale-105"
              >
                <Link href="/services">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-[#1B4061] px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg transition-all duration-300 bg-transparent font-bold hover:scale-105"
              >
                <Link href="/contact">Schedule Consultation</Link>
              </Button>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  )
}
