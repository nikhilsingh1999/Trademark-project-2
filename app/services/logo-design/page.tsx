import Image from "next/image"
import { CheckCircle, Sparkles, ShieldCheck, TrendingUp, Handshake, Globe, Gavel, Phone, ArrowRight, Download, StampIcon, Gem, Rocket, GlobeLock } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button" // Added Button import
import ServiceHeroForm from "@/components/service-hero-form"
import SectionNavigation from "@/components/section-navigation"
import logoDesignService from "./data"

export default function LogoDesign() {
  const service = logoDesignService // Use the directly imported service data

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
        <div className="sticky py-3 top-0 z-30 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
          <SectionNavigation sections={sections} />
        </div>
      )}

      {/* Overview Section */}
     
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
