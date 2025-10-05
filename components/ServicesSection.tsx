"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Scale,
  FileText,
  Shield,
  Calculator,
  Building,
  Users,
  CheckCircle,
  ArrowRight,
  Briefcase,
  Globe,
  Award,
  BookOpen,
  CreditCard,
  Factory,
  Zap,
  Sparkles,
  Gift,
} from "lucide-react"
import Link from "next/link"

const ServicesSection = () => {
  const [activeCategory, setActiveCategory] = useState("ip")

  const categories = [
    // { id: "all", name: "All Services", icon: <Briefcase className="h-4 w-4" /> },
    { id: "ip", name: "Intellectual Property", icon: <Shield className="h-4 w-4" /> },
    { id: "taxation", name: "Taxation", icon: <Calculator className="h-4 w-4" /> },
    { id: "registration", name: "Registration", icon: <Building className="h-4 w-4" /> },
    { id: "compliance", name: "Compliance", icon: <Users className="h-4 w-4" /> },
  ]

  const services = [
    // IP Services
    {
      category: "ip",
      icon: <Scale className="h-8 w-8 text-white" />,
      title: "Trademark Registration",
      description: "Protect your brand identity with comprehensive trademark registration and monitoring services.",
      price: "₹0",
      features: ["Free Trademark Search", "Expert Consultation", "Government Filing", "Certificate Delivery"],
      href: "/services/trademark-registration",
      zeroCharge: true,
    },
    {
      category: "ip",
      icon: <Award className="h-8 w-8 text-white" />,
      title: "Trademark Renewal",
      description: "Renew your existing trademarks to maintain continuous protection and avoid expiration.",
      price: "₹0",
      features: ["Renewal Filing", "Status Tracking", "Expert Support", "Timely Reminders"],
      href: "/services/trademark-renewal",
      zeroCharge: true,
    },
    {
      category: "ip",
      icon: <Globe className="h-8 w-8 text-white" />,
      title: "International Trademark",
      description: "Expand your brand protection globally with Madrid Protocol and direct country filings.",
      price: "₹0",
      features: ["Madrid Protocol", "Multi-country Filing", "Global Protection", "Expert Guidance"],
      href: "/services/international-trademark",
      zeroCharge: true,
    },
    {
      category: "ip",
      icon: <BookOpen className="h-8 w-8 text-white" />,
      title: "Copyright Registration",
      description: "Protect your creative works, software, and content with comprehensive copyright registration.",
      price: "₹0",
      features: ["Creative Works", "Software Protection", "Content Rights", "Legal Documentation"],
      href: "/services/copyright-registration",
      zeroCharge: true,
    },

    // Taxation Services
    {
      category: "taxation",
      icon: <FileText className="h-8 w-8 text-white" />,
      title: "GST Registration",
      description: "Complete GST registration and compliance services for businesses across India.",
      price: "₹0",
      features: ["GST Number", "Return Filing", "Compliance Support", "Expert Guidance"],
      href: "/services/gst-registration",
      zeroCharge: true,
    },
    {
      category: "taxation",
      icon: <Calculator className="h-8 w-8 text-white" />,
      title: "GST Filing",
      description: "Monthly and quarterly GST return filing with accuracy and timely submission.",
      price: "₹0",
      features: ["Monthly Returns", "Quarterly Filing", "Error-free Process", "Compliance Check"],
      href: "/services/gst-filing",
      zeroCharge: true,
    },
    {
      category: "taxation",
      icon: <CreditCard className="h-8 w-8 text-white" />,
      title: "Income Tax Filing",
      description: "Professional ITR filing services with maximum refunds and complete tax planning.",
      price: "₹0",
      features: ["ITR Filing", "Tax Planning", "Refund Processing", "Year-round Support"],
      href: "/services/income-tax-filing",
      zeroCharge: true,
    },

    // Registration Services
    {
      category: "registration",
      icon: <Building className="h-8 w-8 text-white" />,
      title: "Company Registration",
      description: "Register your Private Limited Company, LLP, or other business entities with complete compliance.",
      price: "₹0",
      features: ["DIN & DSC", "Name Approval", "MOA & AOA", "Certificate of Incorporation"],
      href: "/services/company-registration",
      zeroCharge: true,
    },
    {
      category: "registration",
      icon: <Factory className="h-8 w-8 text-white" />,
      title: "MSME Registration",
      description: "Register your business as MSME to avail government benefits and subsidies.",
      price: "₹0",
      features: ["Udyam Registration", "Government Benefits", "Subsidy Access", "Expert Support"],
      href: "/services/msme-registration",
      zeroCharge: true,
    },
    {
      category: "registration",
      icon: <Award className="h-8 w-8 text-white" />,
      title: "ISO Certification",
      description: "Get ISO certification for quality management and international business credibility.",
      price: "₹0",
      features: ["ISO 9001", "Quality Management", "International Recognition", "Audit Support"],
      href: "/services/iso-certification",
      zeroCharge: true,
    },

    // Compliance Services
    {
      category: "compliance",
      icon: <Users className="h-8 w-8 text-white" />,
      title: "Legal Compliance",
      description: "End-to-end legal compliance solutions to keep your business legally compliant.",
      price: "₹0",
      features: ["Compliance Calendar", "Legal Notices", "Documentation", "Expert Support"],
      href: "/services/legal-compliance",
      zeroCharge: true,
    },
    {
      category: "compliance",
      icon: <Shield className="h-8 w-8 text-white" />,
      title: "Annual Compliance",
      description: "Complete annual compliance package for companies including ROC filings and audits.",
      price: "₹0",
      features: ["ROC Filing", "Annual Returns", "Board Resolutions", "Audit Support"],
      href: "/services/annual-compliance",
      zeroCharge: true,
    },
  ]

  const getFilteredServices = () => {
    if (activeCategory === "all") {
      // Show 3 services from each category
      const ipServices = services.filter((s) => s.category === "ip").slice(0, 3)
      const taxServices = services.filter((s) => s.category === "taxation").slice(0, 3)
      const regServices = services.filter((s) => s.category === "registration").slice(0, 3)
      const compServices = services.filter((s) => s.category === "compliance").slice(0, 3)
      return [...ipServices, ...taxServices, ...regServices, ...compServices]
    }
    return services.filter((service) => service.category === activeCategory).slice(0, 3)
  }

  const filteredServices = getFilteredServices()

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-slate-100/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#FFC24F]/20 to-deep-blue/10 rounded-full blur-3xl opacity-60 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-deep-blue/20 to-[#FFC24F]/10 rounded-full blur-3xl opacity-60 -z-10"></div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-[#FFC24F] rounded-full animate-pulse opacity-60"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-deep-blue rounded-full animate-bounce opacity-40"></div>
      <div className="absolute bottom-40 left-20 w-3 h-3 bg-[#FFC24F] rounded-full animate-ping opacity-50"></div>

      <div className="container mx-auto px-4 md:px-8 lg:px-32">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FFC24F]/20 to-deep-blue/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-[#FFC24F]/30 ">
            <Gift className="h-5 w-5 text-deep-blue" />
            <span className="text-sm font-bold text-deep-blue tracking-wide">₹0 SERVICE CHARGES</span>
            <Sparkles className="h-4 w-4 text-[#FFC24F] animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-6xl font-poppins font-bold bg-gradient-to-r from-deep-blue to-deep-blue/80 bg-clip-text text-transparent mb-6 leading-tight">
            Premium Business Solutions
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Expert legal, compliance, and business services with{" "}
            <span className="font-bold text-deep-blue">absolutely no service charges</span> - tailored for your success
          </p>
        </div>

        {/* Zero Charge Highlight Banner */}
        <div className="bg-gradient-to-r from-deep-blue to-deep-blue/90 rounded-2xl p-8 mb-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFC24F]/10 to-transparent"></div>
          <div className="relative z-10 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Zap className="h-8 w-8 text-[#FFC24F] animate-pulse" />
              <h3 className="text-3xl font-serif font-bold text-white">₹0 Service Charges on All Services</h3>
              <Zap className="h-8 w-8 text-[#FFC24F] animate-pulse" />
            </div>
            <p className="text-[#FFC24F]/90 text-lg">
              Pay only government fees • No hidden charges • Expert consultation included
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-gradient-to-r from-deep-blue to-deep-blue/90 text-white shadow-xl shadow-deep-blue/30 scale-105"
                  : "bg-white text-deep-blue hover:bg-[#FFC24F]/10 border-2 border-deep-blue/20 hover:border-[#FFC24F] hover:scale-105"
              }`}
            >
              {category.icon}
              <span className="hidden sm:inline">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredServices.map((service, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:scale-105 bg-white/90 backdrop-blur-sm"
            >
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/5 to-[#FFC24F]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Zero Charge Badge */}
              <div className="absolute top-4 right-4 z-10">
                <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg animate-pulse">
                  <Gift className="h-3 w-3 mr-1" />
                  ₹0 CHARGES
                </Badge>
              </div>

              <CardHeader className="pb-4 relative z-10">
                <div className="flex items-start justify-center mb-6">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-deep-blue to-deep-blue/80 shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    {service.icon}
                  </div>
                  {/* <div className="text-right">
                    <Badge className="text-deep-blue border-deep-blue bg-[#FFC24F]/20 font-bold text-lg px-3 py-1">
                      {service.price}
                    </Badge>
                  </div> */}
                </div>
                <CardTitle className="text-xl text-deep-blue group-hover:text-deep-blue/90 transition-colors mb-3 font-bold">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-slate-600 leading-relaxed text-sm">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="relative z-10">
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-slate-600">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="w-full bg-gradient-to-r from-deep-blue to-deep-blue/90 hover:from-[#FFC24F] hover:to-[#FFC24F]/90 hover:text-deep-blue hover:shadow-xl hover:scale-105 transition-all duration-300 border-0 text-white font-bold py-3"
                >
                  <Link href={service.href}>
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Services Button */}
        {activeCategory !== "all" && (
          <div className="text-center mb-12">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-[#FFC24F] to-[#FFC24F]/90 hover:from-deep-blue hover:to-deep-blue/90 text-deep-blue hover:text-white px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 font-bold"
            >
              <Link href={`/services/${activeCategory}`}>
                View All {categories.find((c) => c.id === activeCategory)?.name} Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        )}

        {/* Simple Navigation Hint - Replace the entire CTA section with this */}
        <div className="text-center">
          <p className="text-slate-600 text-lg">
            Want to see how it works?
            <span className="text-deep-blue font-semibold ml-2">Scroll down to learn our simple 4-step process →</span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
