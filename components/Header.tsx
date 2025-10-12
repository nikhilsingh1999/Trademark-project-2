"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  Menu,
  ChevronDown,
  ChevronRight,
  Scale,
  Building,
  Shield,
  Calculator,
  FileText,
  Info,
  Copyright,
  Lightbulb,
  Palette,

  BadgeIndianRupeeIcon
} from "lucide-react"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  // Navigation structure with multi-level menus
  const navigationData = {
    "Trademark & IP": {
      icon: <Shield className="h-4 w-4 mr-2" />,
      categories: {
        Trademark: {
          icon: <Scale className="h-4 w-4 mr-2" />,
          services: [
            { name: "Trademark Registration", href: "/services/trademark-registration" },
            { name: "Trademark Search", href: "/services/trademark-search" },
            { name: "Respond to TM Objection", href: "/services/tm-objection" },
            // { name: "Trademark Watch", href: "/services/trademark-watch" },
            { name: "Trademark Renewal", href: "/services/trademark-renewal" },
            { name: "Trademark Assignment", href: "/services/trademark-assignment" },
            { name: "International Trademark", href: "/services/international-trademark" },
            { name: "Trademark Class Finder", href: "/services/trademark-class-finder" },
          ],
        },
        Copyright: {
          icon: <Copyright className="h-4 w-4 mr-2" />,
          services: [
            { name: "Copyright Registration", href: "/services/copyright-registration" },
            { name: "Copyright Music", href: "/services/copyright-music" },
          ],
        },
        Patent: {
          icon: <Lightbulb className="h-4 w-4 mr-2" />,
          services: [
            { name: "Indian Patent Search", href: "/services/indian-patent-search" },
            { name: "Provisional Patent Application", href: "/services/provisional-patent" },
            { name: "Patent Registration", href: "/services/patent-registration" },
          ],
        },
        Design: {
          icon: <Palette className="h-4 w-4 mr-2" />,
          services: [
            { name: "Logo Design", href: "/services/logo-design" },
            { name: "Design Registration", href: "/services/design-registration" },
          ],
        },
      },
    },
    Registrations: {
      icon: <Building className="h-4 w-4 mr-2" />,
      categories: {
        "Company Registration": {
          icon: <Building className="h-4 w-4 mr-2" />,
          services: [
            { name: "Private Limited Company", href: "/services/pvt-ltd" },
            { name: "Limited Liability Partnership", href: "/services/llp" },
            { name: "One Person Company", href: "/services/opc" },
            { name: "Sole Proprietorship", href: "/services/sole-proprietorship" },
            { name: "Partnerrship Firm", href: "/services/partnership-firm" },
            { name: "Startup India Registration", href: "/services/startup-india-registration" },
            { name: "Nidhi Company", href: "/services/nidhi-company" },
          ],
        },
        FSSAI: {
          icon: <FileText className="h-4 w-4 mr-2" />,
          services: [{ name: "FSSAI Registration", href: "/services/fssai-registration" }],
        },
        ISO: {
          icon: <Shield className="h-4 w-4 mr-2" />,
          services: [{ name: "ISO Registration", href: "/services/iso-registration" }],
        },
      },
    },
    Taxation: {
      icon: <Calculator className="h-4 w-4 mr-2" />,
      categories: {
        GST: {
          icon: <Calculator className="h-4 w-4 mr-2" />,
          services: [
            { name: "GST Registration", href: "/services/gst-registration" },
            { name: "GST Filing", href: "/services/gst-filing" },
            { name: "GST Cancellation and Revocation", href: "/services/gst-cancellation" },
          ],
        },
        ITR: {
          icon: <FileText className="h-4 w-4 mr-2" />,
          services: [
            { name: "Income Tax Filing", href: "/services/itr-filing" },
            { name: "Tax Planning", href: "/services/tax-planning" },
          ],
        },
      },
    },
  }

  return (
    <header
      className="sticky top-0 z-50 w-full bg-deep-blue shadow-lg"
      style={{ boxShadow: "0 4px 10px rgba(0, 0, 0, 0.8)" }}
    >
      {/* Main navigation */}
      <nav className="mx-auto px-4 py-3 lg:py-4 lg:px-28">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Scale className="h-6 w-6 lg:h-8 lg:w-8 text-brand-orange" />
            <span className="text-lg lg:text-xl font-bold text-white">Legal Dhara</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {Object.entries(navigationData).map(([mainItem, mainData]) => (
              <div key={mainItem} className="relative group">
                <div className="flex items-center text-white hover:text-brand-orange transition-colors cursor-pointer">
                  {mainData.icon}
                  {mainItem} <ChevronDown className="ml-1 h-4 w-4" />
                </div>

                {/* First Level Dropdown - Categories */}
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-md shadow-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  {Object.entries(mainData.categories).map(([category, categoryData]) => (
                    <div key={category} className="relative group/category">
                      <div className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-brand-orange transition-colors cursor-pointer">
                        <div className="flex items-center">
                          {categoryData.icon}
                          {category}
                        </div>
                        <ChevronRight className="h-4 w-4" />
                      </div>

                      {/* Second Level Dropdown - Services */}
                      <div className="absolute top-0 left-full ml-1 w-64 bg-white rounded-md shadow-lg border opacity-0 invisible group-hover/category:opacity-100 group-hover/category:visible transition-all duration-200 z-50">
                        {categoryData.services.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-brand-orange transition-colors first:rounded-t-md last:rounded-b-md text-sm"
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <Link href="/services" className="flex items-center text-white hover:text-brand-orange transition-colors">
              <FileText className="h-4 w-4 mr-2" />
              Services
            </Link>

            <Link href="/pricing" className="flex items-center text-white hover:text-brand-orange transition-colors">
              <BadgeIndianRupeeIcon className="h-4 w-4 mr-2" />
              Pricing
            </Link>

            <Button
              variant="outline"
              className="bg-brand-orange text-gray-800 hover:bg-brand-orange hover:text-white px-4 lg:px-6"
            >
              <Link href="/login">Login</Link>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger className="lg:hidden">
              <Menu className="h-5 w-5 lg:h-6 lg:w-6 text-white" />
            </SheetTrigger>
            <SheetContent className="overflow-y-auto max-h-screen">
              <div className="flex flex-col space-y-4 mt-8 pb-8">
                {/* Mobile Navigation Structure */}
                {Object.entries(navigationData).map(([mainItem, mainData]) => (
                  <div key={mainItem} className="space-y-2">
                    <div className="flex items-center text-lg font-semibold text-deep-blue">
                      {mainData.icon}
                      {mainItem}
                    </div>

                    {/* Categories */}
                    {Object.entries(mainData.categories).map(([category, categoryData]) => (
                      <div key={category} className="ml-6 space-y-2">
                        <div className="flex items-center text-md font-medium text-gray-800">
                          {categoryData.icon}
                          {category}
                        </div>

                        {/* Services */}
                        <div className="ml-6 space-y-1">
                          {categoryData.services.map((service) => (
                            <Link
                              key={service.href}
                              href={service.href}
                              className="block text-sm text-gray-600 hover:text-brand-orange transition-colors"
                              onClick={() => setIsOpen(false)}
                            >
                              {service.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}

                <Link href="/services" className="text-lg font-medium" onClick={() => setIsOpen(false)}>
                  Services Overview
                </Link>
                <Link href="/about" className="text-lg font-medium" onClick={() => setIsOpen(false)}>
                  About
                </Link>
                <Link href="/contact" className="text-lg font-medium" onClick={() => setIsOpen(false)}>
                  Contact
                </Link>

                <Button className="bg-brand-orange hover:bg-orange-600 w-full">
                  <Link href="/login">Login</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}

export default Header
