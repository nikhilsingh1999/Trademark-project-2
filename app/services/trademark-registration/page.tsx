"use client"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { IconMap, type IconName } from "@/lib/icon-map"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  CheckCircle,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Handshake,
  Globe,
  Gavel,
  Phone,
  ArrowRight,
  Download,
  Rocket,
  StampIcon,
  GlobeLock,
  Gem,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import SectionNavigation from "@/components/section-navigation"
import ServiceHeroForm from "@/components/service-hero-form"
import { trademarkRegistrationService } from "./data"

export default function TrademarkRegistrationPage() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const service = trademarkRegistrationService
  
  // const ServiceIconComponent = IconMap[service.icon as IconName] || IconMap.Default


  const sections = [
  { id: "overview", title: "Overview" },
  { id: "MCFT", title: "MCFT" },
  { id: "eligibility", title: "Eligibility" },
  { id: "types", title: "Types" },
  { id: "benefits", title: "Benefits" },
  { id: "documents", title: "Documents" },
  { id: "how-to-register", title: "How-to-register" },
  { id: "trademark-symbols", title: "Trademark Symbols" },
  { id: "differences", title: " Differences" },
  { id: "classes", title: "Classes" },
  { id: "TS", title: "Trademark Search" },

  { id: "why-choose-us", title: "Why-choose-us" },
  { id: "faq", title: "FAQ" },
]
  return (
    <div className="min-h-screen bg-gradient-to-br from-rang via-white to-light-orange dark:from-gray-950 dark:via-gray-900 dark:to-deep-blue">
 
      {/* Hero Section and Form (Common for all services) */}
      <ServiceHeroForm service={service} />

      {/* Enhanced Section Navigation */}
      
          <SectionNavigation sections={sections} />
        
      {/* Enhanced Overview Section */}
      <section
        id="overview"
        className="px-20 py-20 bg-gradient-to-br from-white to-light-orange dark:from-gray-900 dark:to-deep-blue"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl lg:text-5xl font-extrabold text-deep-blue dark:text-white leading-tight">
                  What is a{" "}
                  <span className="bg-gradient-to-r from-deep-blue to-gray-600 bg-clip-text text-transparent">
                    Trademark ?
                  </span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                  {service.details?.whatIsTrademark}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300">
                  <Globe className="h-12 w-12 text-deep-blue mb-4" />
                  <h3 className="text-lg font-semibold text-deep-blue dark:text-white mb-2">Legal Protection</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Nationwide exclusive rights to use your brand name and logo
                  </p>
                </div>
                <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300">
                  <ShieldCheck className="h-12 w-12 text-brand-orange mb-4" />
                  <h3 className="text-lg font-semibold text-deep-blue dark:text-white mb-2">Brand Value</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    Increases business credibility and market value significantly
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700">
                <Image
                  src="/placeholder.svg?height=400&width=500"
                  alt="Trademark Protection Illustration"
                  width={500}
                  height={400}
                  className="rounded-2xl"
                />
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-deep-blue to-gray-400 rounded-3xl opacity-20 blur-xl"></div>
            </div>
          </div>

          {/* Trademark Act Section */}
          <div className="text-center max-w-5xl mx-auto">
            <Card className="bg-gradient-to-br from-light-orange to-rang dark:from-gray-800 dark:to-deep-blue border-0 shadow-2xl rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-deep-blue/5 to-gray-600/5"></div>
              <CardContent className="relative z-10 p-12">
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-r from-deep-blue to-gray-600 rounded-2xl flex items-center justify-center">
                    <Gavel className="h-10 w-10 text-white" />
                  </div>
                </div>
                <h3 className="text-3xl lg:text-4xl font-bold text-deep-blue dark:text-white mb-6">
                  Trademark Act of 1999
                </h3>
                <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                  {service.details?.trademarkAct1999}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Most Commonly Filed Trademarks */}
      {service.details?.commonlyFiledTrademarks && service.details?.commonlyFiledTrademarks.length > 0 && (
        <section id="MCFT" className="px-4 py-20 bg-gradient-to-br from-rang to-white dark:from-gray-950 dark:to-gray-800">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-deep-blue dark:text-white mb-6">
                Most Commonly Filed Trademarks
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                The brand "NIKE" is used as a sample representation of each trademark type
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {service.details?.commonlyFiledTrademarks.map((item, index) => (
                <Card
                  key={index}
                  className="group bg-white dark:bg-gray-800 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 rounded-3xl overflow-hidden transform hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/5 to-gray-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <CardHeader className="relative z-10 text-center pb-4 pt-8">
                    <CardTitle className="text-xl font-bold text-deep-blue dark:text-white group-hover:text-deep-blue transition-colors">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10 flex flex-col items-center text-center space-y-6 px-6 pb-8">
                    <div className="relative">
                      <Image
                        src={`/placeholder.svg?height=120&width=180&query=${item.imageQuery}`}
                        alt={item.title}
                        width={180}
                        height={120}
                        className="object-contain rounded-xl"
                      />
                      <div className="absolute -inset-2 bg-gradient-to-r from-deep-blue/20 to-gray-400/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{item.description}</p>
                    <Button className="w-full bg-gradient-to-r from-deep-blue to-gray-600 hover:from-deep-blue/90 hover:to-gray-600/90 text-white font-semibold py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                      Register Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

       {/* Enhanced Eligibility Section */}
      {service.details?.whoCanApply && service.details?.whoCanApply.length > 0 && (
        <section
          id="eligibility"
          className="py-20 px-20 bg-gradient-to-br from-white to-light-orange dark:from-gray-900 dark:to-deep-blue"
        >
          <div className="container mx-auto px-4">
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-2xl rounded-3xl overflow-hidden max-w-6xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-500/5 to-deep-blue/5"></div>
              <CardHeader className="relative z-10 text-center py-12 bg-gradient-to-r from-deep-blue to-gray-500">
                <CardTitle className="text-4xl font-bold text-white mb-4">
                  Who Can Apply for Trademark Registration?
                </CardTitle>
                <p className="text-xl text-gray-100 max-w-3xl mx-auto">
                  The following entities are eligible to apply for trademark registration in India
                </p>
              </CardHeader>
              <CardContent className="relative z-10 p-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {service.details?.whoCanApply.map((applicant, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-6 bg-gradient-to-r from-light-orange to-rang dark:from-gray-700 dark:to-gray-600 rounded-2xl border border-light-orange dark:border-gray-600 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-gradient-to-r from-deep-blue to-gray-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="h-6 w-6 text-white" />
                      </div>
                      <span className="text-lg font-semibold text-deep-blue dark:text-white">{applicant}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}


      {/* Enhanced Types Section */}
      {service.details?.typesOfTrademarks && service.details?.typesOfTrademarks.length > 0 && (
        <section
          id="types"
          className="py-20 px-20 bg-gradient-to-br from-rang to-white dark:from-gray-950 dark:to-gray-800"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-deep-blue dark:text-white mb-6">
                Types of Trademarks in India
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Understanding different trademark types helps you choose the right protection for your brand assets
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {service.details?.typesOfTrademarks.map((type, index) => (
                <Card
                  key={index}
                  className="group bg-white dark:bg-gray-800 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 rounded-3xl overflow-hidden transform hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <CardHeader className="relative z-10 pb-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-brand-orange to-red-500 rounded-2xl flex items-center justify-center mb-4">
                      <Sparkles className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-deep-blue dark:text-white group-hover:text-brand-orange dark:group-hover:text-brand-orange transition-colors">
                      {type.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10 space-y-4">
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{type.description}</p>
                    {type.example && (
                      <div className="p-4 bg-light-orange dark:bg-gray-700 rounded-xl border-l-4 border-brand-orange">
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          <span className="font-semibold text-brand-orange">Example:</span> {type.example}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}


      {/* Enhanced Benefits Section */}
      <section
        id="benefits"
        className="py-20 px-20 bg-gradient-to-br from-deep-blue via-deep-blue to-gray-600 relative overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-60 h-60 bg-brand-orange rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Why Register Your Trademark?</h2>
            <p className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Trademark registration provides comprehensive legal protection and numerous business advantages. Here's
              why thousands of businesses trust us with their trademark registration:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service?.details?.whyRegisterDetailed?.map((reason, index) => (
              <Card
                key={index}
                className="group bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-0 shadow-2xl hover:shadow-white/10 transition-all duration-500 rounded-3xl overflow-hidden transform hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/10 to-gray-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardContent className="relative z-10 p-8 text-center space-y-6">
                  <div className="mx-auto w-20 h-20 bg-gradient-to-br from-deep-blue to-gray-500 rounded-2xl flex items-center justify-center shadow-2xl">
                    {reason.title.includes("Public") && <ShieldCheck className="h-10 w-10 text-white" />}
                    {reason.title.includes("Distinction") && <Sparkles className="h-10 w-10 text-white" />}
                    {reason.title.includes("Trust") && <Handshake className="h-10 w-10 text-white" />}
                    {reason.title.includes("Value") && <TrendingUp className="h-10 w-10 text-white" />}
                    {reason.title.includes("Licensing") && <StampIcon className="h-10 w-10 text-white" />}
                    {reason.title.includes("Valuable") && <Gem className="h-10 w-10 text-white" />}
                    {reason.title.includes("Boosts") && <Rocket className="h-10 w-10 text-white" />}
                    {reason.title.includes("Protects") && <GlobeLock className="h-10 w-10 text-white" />}
                  </div>
                  <h3 className="text-xl font-bold text-deep-blue dark:text-white group-hover:text-deep-blue dark:group-hover:text-brand-orange transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{reason.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

     

     

      {/* Enhanced Fees Section */}
      <section
        id="fees"
        className="py-20 bg-gradient-to-br from-light-orange to-rang dark:from-deep-blue dark:to-indigo-950"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Card className="bg-white dark:bg-gray-800 border-0 shadow-2xl rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/5 to-indigo-500/5"></div>
              <CardContent className="relative z-10 p-12">
                <div className="mb-8">
                  <div className="w-24 h-24 bg-gradient-to-r from-deep-blue to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <TrendingUp className="h-12 w-12 text-white" />
                  </div>
                  <h2 className="text-4xl lg:text-5xl font-bold text-deep-blue dark:text-white mb-6">
                    Transparent Pricing
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                    No hidden costs, no surprises. Get comprehensive trademark registration at an unbeatable price.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="text-6xl font-extrabold bg-gradient-to-r from-deep-blue to-indigo-600 bg-clip-text text-transparent">
                    {service.price}
                  </div>
                  <div className="text-2xl text-gray-600 dark:text-gray-300">
                    Complete Registration • Timeline: {service.timeline}
                  </div>

                  {service.zeroServiceCharges && (
                    <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl font-bold text-lg shadow-lg">
                      <Sparkles className="h-6 w-6 mr-2" />
                      Zero Service Charges!
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-deep-blue to-indigo-600 hover:from-deep-blue/90 hover:to-indigo-600/90 text-white font-bold px-8 py-4 rounded-2xl shadow-xl"
                    >
                      Get Detailed Quote
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-deep-blue text-deep-blue hover:bg-deep-blue hover:text-white font-bold px-8 py-4 rounded-2xl bg-transparent"
                    >
                      <Download className="mr-2 h-5 w-5" />
                      Download Brochure
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Documents Section */}
      {service.details?.requiredDocuments && (
        <section
          id="documents"
          className="py-20 bg-gradient-to-br from-white to-rang dark:from-gray-900 dark:to-gray-800"
        >
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-2xl rounded-3xl overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-deep-blue to-gray-600 text-white text-center py-12">
                  <CardTitle className="text-4xl font-bold mb-4">Required Documents & Details</CardTitle>
                  <p className="text-xl text-blue-100">Everything you need to complete your trademark registration</p>
                </CardHeader>
                <CardContent className="p-12 space-y-12">
                  <div>
                    <h3 className="text-3xl font-bold text-deep-blue dark:text-white mb-8 text-center">
                      Initial Details Required
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {(service.details?.requiredDocuments.initialDetails ?? []).map((detail, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-4 p-6 bg-gradient-to-r from-light-orange to-rang dark:from-gray-700 dark:to-gray-600 rounded-2xl border border-light-orange dark:border-gray-600"
                        >
                          <div className="w-8 h-8 bg-gradient-to-r from-deep-blue to-gray-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                            <CheckCircle className="h-5 w-5 text-white" />
                          </div>
                          <span className="text-lg text-gray-800 dark:text-gray-200 leading-relaxed">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-3xl font-bold text-deep-blue dark:text-white mb-8 text-center">
                      Documents by Applicant Type
                    </h3>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {(service.details?.requiredDocuments.documentTypes ?? []).map((type, index) => (
                        <Card
                          key={index}
                          className="bg-gradient-to-br from-rang to-white dark:from-gray-700 dark:to-gray-600 border border-gray-200 dark:border-gray-600 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden"
                        >
                          <CardHeader className="bg-gradient-to-r from-deep-blue to-gray-600 text-white text-center py-6">
                            <CardTitle className="text-xl font-bold">{type.type}</CardTitle>
                          </CardHeader>
                          <CardContent className="p-6">
                            <ul className="space-y-3">
                              {type.documents.map((doc, docIndex) => (
                                <li key={docIndex} className="flex items-start gap-3">
                                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                  <span className="text-gray-700 dark:text-gray-300">{doc}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Enhanced Process Steps */}
      <section
        id="how-to-register"
        className="py-20 bg-gradient-to-br from-light-orange to-rang dark:from-deep-blue dark:to-indigo-950"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Our Registration Process
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A streamlined, transparent process designed to get your trademark registered efficiently
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-deep-blue to-gray-600 rounded-full hidden md:block"></div>

            <div className="space-y-12">
              {service.details?.processSteps?.map((step, index) => (
                <div key={index} className="relative flex items-center md:justify-between md:even:flex-row-reverse">
                  {/* Step Number Circle */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 z-10 w-16 h-16 bg-gradient-to-r from-deep-blue to-gray-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-xl flex-shrink-0 md:static md:translate-x-0">
                    {index + 1}
                  </div>

                  {/* Step Content Card */}
                  <Card className="flex-1 bg-white dark:bg-gray-800 border-0 shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 p-6 md:p-8 md:w-[calc(50%-40px)]">
                    <CardContent className="space-y-4">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

       {/* New: Enhanced Trademark Symbols Section */}
      {service.details?.trademarkSymbols && service.details?.trademarkSymbols.length > 0 && (
        <section
          id="trademark-symbols"
          className="py-20 px-4 bg-gradient-to-br from-light-orange to-rang dark:from-deep-blue dark:to-indigo-950"
        >
          <div className="container mx-auto px-16 lg:px-28">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-deep-blue dark:text-white mb-6">
                Understanding Trademark Symbols
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
                Learn the meaning and proper usage of common trademark symbols to protect your brand effectively
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {service.details?.trademarkSymbols.map((symbol, index) => (
                <Card
                  key={index}
                  className="group bg-white dark:bg-gray-800 border-0 shadow-xl hover:shadow-2xl transition-all duration-500 rounded-3xl overflow-hidden transform hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <CardContent className="relative z-10 p-8 text-center space-y-6">
                    <div className="mx-auto w-24 h-24 rounded-2xl bg-gradient-to-r from-deep-blue to-gray-600 flex items-center justify-center text-white text-6xl font-bold shadow-2xl">
                      {symbol.symbol}
                    </div>
                    <h3 className="text-2xl font-bold text-deep-blue dark:text-white group-hover:text-brand-orange transition-colors">
                      {symbol.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">{symbol.description}</p>

                    {/* Additional usage guidelines */}
                    <div className="p-4 bg-gradient-to-r from-light-orange to-rang dark:from-gray-700 dark:to-gray-600 rounded-xl">
                      <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                        {symbol.symbol === "™" &&
                          "Use this symbol while your application is pending or for unregistered marks you're claiming."}
                        {symbol.symbol === "®" &&
                          "Only use this symbol after your trademark is officially registered. Unauthorized use is illegal."}
                        {symbol.symbol === "℠" &&
                          "Specifically for service marks that are unregistered but claimed by your business."}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Additional Information Card */}
            <Card className="bg-gradient-to-r from-deep-blue to-gray-600 text-white border-0 shadow-2xl rounded-3xl overflow-hidden">
              <CardContent className="p-12 text-center">
                <h3 className="text-3xl font-bold mb-6">Important Legal Notice</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-blue-100">Proper Usage Guidelines:</h4>
                    <ul className="space-y-2 text-blue-100">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>Always place symbols in superscript position</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>Use ® only after official registration</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>™ can be used during application process</span>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-blue-100">Legal Consequences:</h4>
                    <ul className="space-y-2 text-blue-100">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                        <span>Misuse of ® symbol can result in legal penalties</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                        <span>False claims of registration are prosecutable</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                        <span>Proper usage strengthens legal protection</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}


      {/* Enhanced Comparison Table */}
      {service.details?.ipComparison && service.details?.ipComparison.length > 0 && (
        <section
          id="differences"
          className="py-20 px-20 bg-gradient-to-br from-white to-light-orange dark:from-gray-900 dark:to-deep-blue"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-deep-blue dark:text-white mb-6">
                Trademark vs Copyright vs Patent
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
                Understanding the differences between intellectual property types helps you choose the right protection
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-deep-blue to-blue-900 text-white">
                      <th className="p-6 text-left font-bold text-lg">Category</th>
                      <th className="p-6 text-left font-bold text-lg">Protection</th>
                      <th className="p-6 text-left font-bold text-lg">Duration</th>
                      <th className="p-6 text-left font-bold text-lg">Application</th>
                      <th className="p-6 text-left font-bold text-lg">Requirements</th>
                      <th className="p-6 text-left font-bold text-lg">Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    {service.details?.ipComparison.map((item, index) => (
                      <tr
                        key={index}
                        className={`border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 ${
                          index % 2 === 0 ? "bg-rang/50 dark:bg-gray-800/50" : "bg-white dark:bg-gray-800"
                        }`}
                      >
                        <td className="p-6 font-bold text-deep-blue dark:text-white text-lg">{item.category}</td>
                        <td className="p-6 text-gray-600 dark:text-gray-300">{item.protection}</td>
                        <td className="p-6 text-gray-600 dark:text-gray-300">{item.duration}</td>
                        <td className="p-6 text-gray-600 dark:text-gray-300">{item.application}</td>
                        <td className="p-6 text-gray-600 dark:text-gray-300">{item.requirements}</td>
                        <td className="p-6 text-gray-600 dark:text-gray-300">{item.example}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

     
     


    

      {/* Enhanced Trademark Classes Section */}
      {service.details?.trademarkClasses && (
        <section
          id="classes"
          className="py-20 px-4 bg-gradient-to-br from-white to-light-orange dark:from-gray-900 dark:to-deep-blue"
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-deep-blue dark:text-white mb-6">
                Understanding Trademark Classes
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
                {service.details?.trademarkClasses.description}
              </p>
            </div>

            <Card className="bg-white dark:bg-gray-800 border-0 shadow-2xl rounded-3xl overflow-hidden max-w-6xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-deep-blue/5 to-gray-500/5"></div>
              <CardContent className="relative z-10 p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  <div className="space-y-6">
                    <h3 className="text-3xl font-bold text-deep-blue dark:text-white">Classes 1-34: Goods</h3>
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                      These classes cover tangible products and physical goods across various industries including
                      chemicals, pharmaceuticals, machinery, vehicles, textiles, and more.
                    </p>
                    <div className="p-6 bg-gradient-to-r from-light-orange to-rang dark:from-gray-700 dark:to-gray-600 rounded-2xl">
                      <h4 className="text-xl font-semibold text-deep-blue dark:text-white mb-3">
                        Popular Goods Classes:
                      </h4>
                      <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <span>Class 9: Computer software and electronics</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <span>Class 25: Clothing and footwear</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <span>Class 30: Food products and beverages</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-3xl font-bold text-deep-blue dark:text-white">Classes 35-45: Services</h3>
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                      These classes cover intangible services including business management, telecommunications,
                      transportation, education, entertainment, and professional services.
                    </p>
                    <div className="p-6 bg-gradient-to-r from-light-orange to-rang dark:from-gray-700 dark:to-gray-600 rounded-2xl">
                      <h4 className="text-xl font-semibold text-deep-blue dark:text-white mb-3">
                        Popular Service Classes:
                      </h4>
                      <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <span>Class 35: Business management and advertising</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <span>Class 41: Education and entertainment</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                          <span>Class 42: Technology and scientific services</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="p-8 bg-gradient-to-r from-deep-blue to-gray-600 rounded-3xl text-white">
                    <h4 className="text-2xl font-bold mb-4">Need Help Choosing the Right Class?</h4>
                    <p className="text-lg mb-6 text-blue-100">
                      Our trademark experts will help you identify the correct classes for your business to ensure
                      comprehensive protection.
                    </p>
                    <Button className="bg-white text-deep-blue hover:bg-gray-100 font-bold px-8 py-3 rounded-2xl shadow-lg">
                      <Link href="/services/trademark-class-finder" className="flex items-center gap-2">
                        Get Class Recommendation
                        <ArrowRight className="h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* Enhanced Trademark Search Section */}
      <section id="TS" className="py-20 px-4 bg-gradient-to-br from-rang to-white dark:from-gray-950 dark:to-gray-800">
        <div className="container mx-auto px-4 lg:px-28">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-deep-blue dark:text-white mb-6">
              Comprehensive Trademark Search
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              {service.details?.trademarkSearch}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Card className="bg-white dark:bg-gray-800 border-0 shadow-xl rounded-3xl overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-deep-blue to-gray-600 text-white text-center py-8">
                  <CardTitle className="text-2xl font-bold">Why Trademark Search is Critical</CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-deep-blue dark:text-white">Avoid Conflicts</h4>
                        <p className="text-gray-600 dark:text-gray-300">
                          Identify existing trademarks that could conflict with your application
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-deep-blue dark:text-white">Save Time & Money</h4>
                        <p className="text-gray-600 dark:text-gray-300">Prevent costly rejections and legal disputes</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-deep-blue dark:text-white">Strategic Planning</h4>
                        <p className="text-gray-600 dark:text-gray-300">
                          Make informed decisions about your brand strategy
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="bg-gradient-to-br from-light-orange to-rang dark:from-gray-800 dark:to-gray-700 border-0 shadow-xl rounded-3xl overflow-hidden">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-deep-blue dark:text-white mb-6 text-center">
                    Our Search Process
                  </h3>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-deep-blue to-gray-600 rounded-full flex items-center justify-center text-white font-bold">
                        1
                      </div>
                      <div>
                        <h4 className="font-semibold text-deep-blue dark:text-white">Identical Mark Search</h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          Search for exact matches in your class
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-deep-blue to-gray-600 rounded-full flex items-center justify-center text-white font-bold">
                        2
                      </div>
                      <div>
                        <h4 className="font-semibold text-deep-blue dark:text-white">Similar Mark Analysis</h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          Identify phonetically and visually similar marks
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-deep-blue to-gray-600 rounded-full flex items-center justify-center text-white font-bold">
                        3
                      </div>
                      <div>
                        <h4 className="font-semibold text-deep-blue dark:text-white">Cross-Class Review</h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          Check related classes for potential conflicts
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-deep-blue to-gray-600 rounded-full flex items-center justify-center text-white font-bold">
                        4
                      </div>
                      <div>
                        <h4 className="font-semibold text-deep-blue dark:text-white">Detailed Report</h4>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          Comprehensive analysis with recommendations
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>



      {/* Enhanced Why Choose Us Section */}
      {service.details?.howWeAssist && service.details?.howWeAssist.length > 0 && (
        <section
          id="why-choose-us"
          className="py-20 px-20 bg-gradient-to-br from-deep-blue via-deep-blue to-gray-900 text-white relative overflow-hidden"
        >
          {/* Background Elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('/placeholder.svg?height=100&width=100')] bg-repeat"></div>
          </div>

          <div className="relative z-10 container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">Why Choose Our Services?</h2>
              <p className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
                Trademark registration can be complex. We simplify it with expert guidance and comprehensive support.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {service.details?.howWeAssist.map((assist, index) => (
                <Card
                  key={index}
                  className="bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all duration-500 rounded-3xl overflow-hidden transform hover:scale-105"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <div className="w-16 h-16 bg-gradient-to-r from-deep-blue to-gray-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl text-white font-bold mb-4">{assist.title}</h3>
                        <p className="text-blue-100 leading-relaxed text-lg">{assist.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center max-w-5xl mx-auto">
              <Card className="bg-gradient-to-r from-deep-blue to-gray-500 backdrop-blur-xl border border-white/30 rounded-3xl overflow-hidden">
                <CardContent className="p-12">
                  <h3 className="text-3xl font-bold mb-6 text-white">Ready to Protect Your Brand?</h3>
                  <p className="text-xl text-blue-100 leading-relaxed mb-8">
                    Join thousands of businesses who trust us with their trademark registration. Get started today and
                    secure your brand's future with comprehensive legal protection.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-brand-orange to-red-500 hover:from-brand-orange/90 hover:to-red-500/90 text-deep-blue font-bold px-8 py-4 rounded-2xl shadow-2xl"
                    >
                      Start Registration Today
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-2 border-white text-white hover:bg-white hover:text-deep-blue font-bold px-8 py-4 rounded-2xl bg-transparent"
                    >
                      <Phone className="mr-2 h-5 w-5" />
                      Call Expert Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Enhanced FAQ Section */}
       {service.details?.faq && service.details?.faq.length > 0 && (
        <section id="faq" className="py-20 bg-gradient-to-br from-white to-rang dark:from-gray-900 dark:to-gray-800">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl lg:text-5xl font-bold text-deep-blue dark:text-white mb-6">
                  Frequently Asked Questions
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                  Get answers to common questions about trademark registration
                </p>
              </div>

              <Card className="bg-white dark:bg-gray-800 border-0 shadow-2xl rounded-3xl overflow-hidden">
                <CardContent className="p-8">
                  <Accordion type="single" collapsible className="w-full space-y-4">
                    {service.details?.faq.map((item, index) => (
                      <AccordionItem
                        key={index}
                        value={`faq-${index}`}
                        className="border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm bg-rang dark:bg-gray-700 overflow-hidden"
                      >
                        <AccordionTrigger className="px-8 py-6 text-left hover:no-underline text-lg font-semibold text-deep-blue dark:text-white hover:text-deep-blue dark:hover:text-brand-orange transition-colors">
                          {item.question}
                        </AccordionTrigger>
                        <AccordionContent className="px-8 pb-6 text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                          {item.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

        {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-deep-blue via-deep-blue to-gray-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold">Secure Your Brand Today</h2>
            <p className="text-2xl text-blue-100">
              Don't wait – protect your valuable intellectual property with India's most trusted trademark registration
              service.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="bg-white text-deep-blue hover:bg-gray-100 font-bold px-12 py-6 rounded-2xl text-xl shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                Register Your Trademark
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-deep-blue font-bold px-12 py-6 rounded-2xl text-xl bg-transparent"
              >
                <Phone className="mr-3 h-6 w-6" />
                1800-123-4567
              </Button>
            </div>
            <div className="flex items-center justify-center gap-8 text-blue-100 pt-8">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Expert Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Transparent Process</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Guaranteed Results</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
