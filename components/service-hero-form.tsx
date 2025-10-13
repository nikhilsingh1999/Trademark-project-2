"use client"
import { BadgeCheck, Sparkles ,ShieldCheck, ArrowRight, Play, CheckCircle, Check, Timer } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
// import { submitConsultationForm } from "@/app/services/actions"

import type { Service } from "@/lib/types"

interface ServiceHeroFormProps {
  service: Service
}

export default function ServiceHeroForm({ service }: ServiceHeroFormProps) {

  const submitConsultationForm = async (formData: FormData) => {
    const fullName = formData.get("fullName") as string 
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string | null
    const city = formData.get("city") as string
    const trademarkName = formData.get("trademarkName") as string | null
    const businessType = formData.get("businessType") as string | null
    console.log("Consultation Request Received:")
    console.log(`Full Name: ${fullName}`)
    console.log(`Email: ${email}`)
    console.log(`Phone: ${phone || "N/A"}`)
    console.log(`City: ${city}`)
    console.log(`Trademark/Brand Name: ${trademarkName || "N/A"}`)
    console.log(`Business Description: ${businessType || "N/A"}`)
  }

  const stats = [
    { number: "5000+", label: "Trademarks Registered", icon: <ShieldCheck className="h-6 w-6" /> }, // Using ShieldCheck as a generic icon for now
    { number: "98%", label: "Success Rate", icon: <Sparkles className="h-6 w-6" /> },
    { number: "10+", label: "Years Experience", icon: <Play className="h-6 w-6" /> }, // Using Play as a generic icon for now
    { number: "24/7", label: "Expert Support", icon: <ShieldCheck className="h-6 w-6" /> }, // Using ShieldCheck as a generic icon for now
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-deep-blue via-deep-blue to-gray-800 py-20 lg:px-24 flex items-center">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('/g_logo.png')] bg-repeat animate-pulse"></div>
      </div>
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-bounce"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-gray-400/20 rounded-full blur-2xl animate-pulse delay-300"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-blue-300/15 rounded-full blur-lg animate-bounce delay-700"></div>
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content - Enhanced */}
          <div className="space-y-8 text-white">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-sm font-semibold backdrop-blur-sm">
                <BadgeCheck className="w-4 h-4 mr-2 text-brand-orange" />
                #1 {service.name} Service
              </div>
              <h1 className="text-5xl lg:text-5xl font-bold leading-tight">
                {service.name}
                <span className="block bg-gradient-to-r from-brand-orange to-yellow-400 bg-clip-text text-transparent">
                  Made Simple
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-blue-100 leading-relaxed max-w-2xl">{service.description}</p>
            </div>
            {/* Enhanced Key Features */}
            {service.details?.keyFeatures && service.details.keyFeatures.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.details.keyFeatures.slice(0, 4).map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
                  >
                    <CheckCircle className="h-6 w-6 text-green-300 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg">{feature.title}</h3>
                      <p className="text-blue-100 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {/* Why Clients Trust Us */}
            <Card className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl shadow-lg p-6">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-white">Why Clients Trust Us</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-blue-100">
                <p className="text-lg leading-relaxed">
                  Join 5,000+ businesses that trust us for their {service.name.toLowerCase()} needs. Our team ensures a
                  smooth and stress-free registration process from start to finish.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-300" />
                    <span>Personalized legal consultation by experts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-300" />
                    <span>Transparent process with regular updates</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-300" />
                    <span>Objection handling at no additional cost</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-green-300" />
                    <span>Full documentation and end-to-end support</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-brand-orange to-yellow-500 hover:from-brand-orange/90 hover:to-yellow-500/90 text-deep-blue font-semibold px-8 py-4 rounded-2xl shadow-2xl hover:shadow-brand-orange/25 transition-all duration-300 transform hover:scale-105"
              >
                Start Registration Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-deep-blue font-semibold px-8 py-4 rounded-2xl backdrop-blur-sm bg-transparent"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </div>
          {/* Right Form Section - Completely Redesigned */}
          <div className="relative">
            {/* Floating Sale Badge */}
            <div className="absolute -top-4 -right-4 z-20 bg-gradient-to-r from-brand-orange to-yellow-500 text-deep-blue font-bold text-sm px-6 py-3 rounded-2xl shadow-2xl animate-bounce">
              <div className="flex items-center gap-2">
                <Timer className="h-4 w-4" />
                LIMITED TIME
              </div>
              <div className="text-center font-extrabold">Free Consultancy Charges</div>
            </div>
            <Card className="relative bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-0 shadow-2xl rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-light-orange to-rang dark:from-gray-800 dark:to-deep-blue opacity-50"></div>
              <CardHeader className="relative z-10 text-center pb-6 pt-12">
                <div className="mx-auto w-16 h-16 bg-gradient-to-r from-deep-blue to-gray-600 rounded-2xl flex items-center justify-center mb-4">
                  <ShieldCheck className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-3xl font-bold bg-gradient-to-r from-deep-blue to-gray-600 bg-clip-text text-transparent">
                  Get Your {service.name} Protected
                </CardTitle>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Expert consultation • Zero hidden fees • 10-year protection
                </p>
              </CardHeader>
              <CardContent className="relative z-10 p-8">
                <form action={submitConsultationForm} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Full Name
                      </Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        placeholder="Enter your full name"
                        required
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-deep-blue transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        required
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-deep-blue transition-colors"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        Mobile Number
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter mobile number"
                        required
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-deep-blue transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        City
                      </Label>
                      <Input
                        id="city"
                        name="city"
                        placeholder="Enter your city"
                        required
                        className="h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-deep-blue transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="BusinessName" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Business name
                    </Label>
                    <Input
                      id="BusinessName"
                      name="BusinessName"
                      placeholder="Enter your Business name"
                      className="h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:border-deep-blue transition-colors"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full text-lg py-4 h-14 font-bold bg-gradient-to-r from-deep-blue to-gray-600 hover:from-deep-blue/90 hover:to-gray-600/90 text-white rounded-2xl shadow-2xl hover:shadow-deep-blue/25 transition-all duration-300 transform hover:scale-[1.02]"
                  >
                    Get Free Consultation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <div className="text-center text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    By submitting this form, you agree to our Terms of Service and Privacy Policy.
                    <br />
                    <strong>100% Safe & Secure</strong> • SSL Protected
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
