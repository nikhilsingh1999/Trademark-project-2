"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import Image from "next/image"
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
  // const [showNumber, setShowNumber] = useState(false);
  // const phoneNumber = "+919876543210"; // your phone number

  // const handleClick = () => {
  //   window.location.href = `tel:${phoneNumber}`;
  // };

  // Navigation structure with multi-level menus
  const navigationData = {
    "Trademark & IP": {
      icon: <Shield className="h-4 w-4 mr-2" />,
      categories: {
        Trademark: {
          icon: <Scale className="h-4 w-4 mr-2" />,
          services: [
            { name: "Trademark Registration Consultancy", href: "/services/trademark-registration" },
            { name: "Trademark Search", href: "/services/trademark-search" },
            { name: "Respond to TM Objection Consultancy", href: "/services/tm-objection" },
            // { name: "Trademark Watch", href: "/services/trademark-watch" },
            { name: "Trademark Renewal Consultancy", href: "/services/trademark-renewal" },
            { name: "Trademark Assignment Consultancy", href: "/services/trademark-assignment" },
            { name: "International Trademark Consultancy", href: "/services/international-trademark" },
            { name: "Trademark Class Finder", href: "/services/trademark-class-finder" },
          ],
        },
        Copyright: {
          icon: <Copyright className="h-4 w-4 mr-2" />,
          services: [
            { name: "Copyright Registration Consultancy", href: "/services/copyright-registration" },
            { name: "Copyright Music Consultancy", href: "/services/copyright-music" },
          ],
        },
        Patent: {
          icon: <Lightbulb className="h-4 w-4 mr-2" />,
          services: [
            { name: "Indian Patent Search Consultancy", href: "/services/indian-patent-search" },
            { name: "Provisional Patent Application Consultancy", href: "/services/provisional-patent" },
            { name: "Patent Registration Consultancy", href: "/services/patent-registration" },
          ],
        },
        Design: {
          icon: <Palette className="h-4 w-4 mr-2" />,
          services: [
            { name: "Logo Design Consultancy", href: "/services/logo-design" },
            { name: "Design Registration Consultancy", href: "/services/design-registration" },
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
            { name: "Private Limited Company Consultancy", href: "/services/pvt-ltd" },
            { name: "Limited Liability Partnership Consultancy", href: "/services/llp" },
            { name: "One Person Company Consultancy", href: "/services/opc" },
            { name: "Sole Proprietorship Consultancy", href: "/services/sole-proprietorship" },
            { name: "Partnerrship Firm Consultancy", href: "/services/partnership-firm" },
            { name: "Startup India Registration Consultancy", href: "/services/startup-india-registration" },
            { name: "Nidhi Company Consultancy", href: "/services/nidhi-company" },
          ],
        },
        FSSAI: {
          icon: <FileText className="h-4 w-4 mr-2" />,
          services: [{ name: "FSSAI Registration Consultancy", href: "/services/fssai-registration" }],
        },
        ISO: {
          icon: <Shield className="h-4 w-4 mr-2" />,
          services: [{ name: "ISO Registration Consultancy", href: "/services/iso-registration" }],
        },
      },
    },
    Taxation: {
      icon: <Calculator className="h-4 w-4 mr-2" />,
      categories: {
        GST: {
          icon: <Calculator className="h-4 w-4 mr-2" />,
          services: [
            { name: "GST Registration Consultancy", href: "/services/gst-registration" },
            { name: "GST Filing Consultancy", href: "/services/gst-filing" },
            { name: "GST Cancellation and Revocation Consultancy", href: "/services/gst-cancellation" },
          ],
        },
        ITR: {
          icon: <FileText className="h-4 w-4 mr-2" />,
          services: [
            { name: "Income Tax Filing Consultancy", href: "/services/itr-filing" },
            { name: "Tax Planning Consultancy", href: "/services/tax-planning" },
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
      <nav className="mx-auto px-4 py-3 lg:py-4 lg:px-24">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
      
        <Image
          src="/assets/LD2.jpg"
          alt="LOGO"
          width={40}
          height={40}
          className="object-contain rounded-md"
          priority
        />
      
      <span className="text-lg lg:text-xl font-bold text-white">
        Legal <span className="text-brand-orange">Dhara</span>
      </span>
    </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {Object.entries(navigationData).map(([mainItem, mainData]) => (
              <div key={mainItem} className="relative group">
              <div className="flex items-center gap-x-2 text-white hover:text-brand-orange transition-colors cursor-pointer whitespace-nowrap">
  <span className="flex-shrink-0">{mainData.icon}</span>
  <span className="truncate">{mainItem}</span>
  <ChevronDown className="ml-1 h-4 w-4 flex-shrink-0" />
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

            {/* <Button
      className="bg-brand-orange hover:bg-orange-600 w-full relative overflow-hidden transition-all duration-300"
      onClick={handleClick}
      onMouseEnter={() => setShowNumber(true)}
      onMouseLeave={() => setShowNumber(false)}
    >
      <span className="transition-all duration-300 ease-in-out">
        {showNumber ? phoneNumber : "Talk to Expert"}
      </span>
    </Button> */}

     <Button className="bg-brand-orange hover:bg-orange-600 w-full">
                   <Link href="/login"> Login </Link>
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
                   <Link href="/login"> Login </Link>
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
