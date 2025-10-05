import Image from "next/image"
import { CheckCircle, Sparkles, ShieldCheck, TrendingUp, Handshake, Globe, Gavel, Phone, ArrowRight, Download, StampIcon, Gem, Rocket, GlobeLock } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, } from "@/components/ui/card"
import { Button } from "@/components/ui/button" // Added Button import
import ServiceHeroForm from "@/components/service-hero-form"
import SectionNavigation from "@/components/section-navigation"
import trademarkSearchService from "./data"

export default function TrademarkSearchPage() {
  const service = trademarkSearchService // Use the directly imported service data

  // Dynamically build sections based on available data
  const sections = [
    service.details?.introductoryText || service.details?.whatIsTrademark
      ? { title: "Overview", id: "overview" }
      : null,
    service.details?.eligibilityCriteria || service.details?.whoCanApply
      ? { title: "Eligibility", id: "eligibility" }
      : null,
    service.details?.typesOfTrademarks ? { title: "Types", id: "types" } : null,
    service.price ? { title: "Fees", id: "fees" } : null,
    service.details?.requiredDocuments ? { title: "Documents", id: "documents" } : null,
    service.details?.ipComparison ? { title: "Differences", id: "differences" } : null,
    service.details?.whyRegisterDetailed ? { title: "Benefits", id: "benefits" } : null,
    service.details?.trademarkClasses ? { title: "Classes", id: "classes" } : null,
    service.details?.processSteps ? { title: "How to Register", id: "how-to-register" } : null,
    service.details?.trademarkSymbols ? { title: "Trademark Symbols", id: "trademark-symbols" } : null,
    service.details?.howWeAssist ? { title: "Why Choose Us", id: "why-choose-us" } : null,
    service.details?.faq ? { title: "FAQs", id: "faqs" } : null,
  ].filter(Boolean) as { title: string; id: string }[] // Filter out nulls and assert type

  return (
    <div className="min-h-screen bg-gradient-to-br from-rang via-white to-light-orange dark:from-gray-950 dark:via-gray-900 dark:to-deep-blue">
      {/* Hero Section and Form (Common for all services) */}
      <ServiceHeroForm service={service} />

      {/* Enhanced Section Navigation */}
      {sections.length > 0 && (
        <div className="sticky py-3 top-4 z-30 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
          <SectionNavigation sections={sections} />
        </div>
      )}

      {/* Overview Section */}
      {(service.details?.introductoryText || service.details?.whatIsTrademark) && (
        <section
          id="overview"
          className="px-20 py-20 bg-gradient-to-br from-white to-light-orange dark:from-gray-900 dark:to-deep-blue"
        >
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl lg:text-5xl font-extrabold text-deep-blue dark:text-white leading-tight">
                    What is {service.name}?
                   
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                    {service.details?.introductoryText || service.details?.whatIsTrademark}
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
                    alt={`${service.name} Illustration`}
                    width={500}
                    height={400}
                    className="rounded-2xl"
                  />
                </div>
                <div className="absolute -inset-4 bg-gradient-to-r from-deep-blue to-gray-400 rounded-3xl opacity-20 blur-xl"></div>
              </div>
            </div>
            
        
          </div>
        </section>
      )}

     


      {/* Fees Section */}
      {service.price && (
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
                      No hidden costs, no surprises. Get comprehensive {service.name.toLowerCase()} at an unbeatable
                      price.
                    </p>
                  </div>
                  <div className="space-y-6">
                    <div className="text-6xl font-extrabold bg-gradient-to-r from-deep-blue to-indigo-600 bg-clip-text text-transparent">
                      {service.price}
                    </div>
                    {service.timeline && (
                      <div className="text-2xl text-gray-600 dark:text-gray-300">
                        Complete Registration • Timeline: {service.timeline}
                      </div>
                    )}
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
      )}


      {/* FAQ Section */}
      {service.details?.faq && service.details?.faq.length > 0 && (
        <section id="faqs" className="py-20 bg-gradient-to-br from-white to-rang dark:from-gray-900 dark:to-gray-800">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl lg:text-5xl font-bold text-deep-blue dark:text-white mb-6">
                  Frequently Asked Questions
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                  Get answers to common questions about {service.name.toLowerCase()}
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
              Don't wait – protect your valuable intellectual property with India's most trusted{" "}
              {service.name.toLowerCase()}
              service.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="bg-white text-deep-blue hover:bg-gray-100 font-bold px-12 py-6 rounded-2xl text-xl shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                Register Your {service.name}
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
