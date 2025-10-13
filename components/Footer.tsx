"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Scale,
  Facebook,
  Instagram,
  Linkedin,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Search,
  RefreshCw,
  FileCheck,
  Globe,
  ShieldCheck,
  Building2,
  FileText,
  Landmark,
  User,
  UtensilsCrossed,
  Award,
  Calculator,
  RefreshCcwDot,
  FileSearch,
} from "lucide-react"
import Image from "next/image"

const Footer = () => {
  const [openMobileCategory, setOpenMobileCategory] = useState<string | null>(null)

  const toggleMobileCategory = (categoryName: string) => {
    setOpenMobileCategory(openMobileCategory === categoryName ? null : categoryName)
  }


   const serviceIcons: Record<string, JSX.Element> = {
    "Trademark Registration": <FileCheck className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Trademark Search": <Search className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Respond to TM Objection": <ShieldCheck className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Trademark Watch": <FileSearch className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Trademark Renewal": <RefreshCw className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Trademark Assignment": <FileText className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "International Trademark": <Globe className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Trademark Class Finder": <Search className="h-4 w-4 text-brand-orange inline-block mr-2" />,

    "Private Limited Company Registration": <Building2 className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Partnership Firm Registration": <User className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "LLP Registration": <FileCheck className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Sole Proprietorship Registration": <User className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Startup India Registration": <Award className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "One Person Company Registration": <User className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Gumasta License": <FileText className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Fssai Registration": <UtensilsCrossed className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "ISO Registration": <Award className="h-4 w-4 text-brand-orange inline-block mr-2" />,

    "GST Registration": <Landmark className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "GST Filing": <FileText className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "GST Cancellation": <RefreshCw className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Income Tax Filing": <Calculator className="h-4 w-4 text-brand-orange inline-block mr-2" />,
    "Tax Planning": <Calculator className="h-4 w-4 text-brand-orange inline-block mr-2" />,
  }



  // Data structure for the service sections in the footer, matching the image layout
  const footerServiceSections = [
    {
      id: "Trademark & IP",
      title: "Trademark & IP",
      desktopColumns: [
        [
          { name: "Trademark Registration", href: "/services/trademark-registration" },
          { name: "Trademark Search", href: "/services/trademark-search" },
          { name: "Respond to TM Objection", href: "/services/tm-objection" },
        ],
        [
          { name: "Trademark Watch", href: "/services/trademark-watch" },
          { name: "Trademark Renewal", href: "/services/trademark-renewal" },
          { name: "Trademark Assignment", href: "/services/trademark-assignment" },
        ],
        [
          { name: "International Trademark", href: "/services/international-trademark" },
          { name: "Trademark Class Finder", href: "/services/trademark-class-finder" },
        ],
      ],
    },
    {
      id: "registrations",
      title: "Registrations",
      desktopColumns: [
        [
          { name: "Private Limited Company Registration", href: "/services/pvt-ltd" },
          { name: "Partnership Firm Registration", href: "/services/partnership" },
          { name: "LLP Registration", href: "/services/llp" },
        ],
        [
          { name: "Sole Proprietorship Registration", href: "/services/sole-proprietorship" },
          { name: "Startup India Registration", href: "#" },
          { name: "One Person Company Registration", href: "/services/opc" },
          { name: "Gumasta License", href: "#" },
        ],

        [
          { name: "Fssai Registration", href: "/services/fssai-registration" },
          { name: "ISO Registration", href: "/services/iso-registration" },
        ],
      ],
    },
    {
      id: "Taxation & compliance",
      title: "Taxation & Compliance",
      desktopColumns: [
        [
          { name: "GST Registration", href: "/services/gst-registration" },
          { name: "GST Filing", href: "/services/gst-Filing" },
          { name: "GST Cancellation", href: "/services/gst-Cancellation" },
        ],
        [
          { name: "Income Tax Filing", href: "/services/itr-filing" },
          { name: "Tax Planning", href: "tax-planning" },
        ],
      ],
    },
  ]

  // Helper to flatten all services within a section for mobile display
  const getAllServicesForSection = (section: (typeof footerServiceSections)[0]) => {
    const allServices: { name: string; href: string }[] = []
    section.desktopColumns.forEach((col) => allServices.push(...col))
    return allServices
  }

  return (
    <footer className="bg-deep-blue text-white">
      <div className=" px-4 md:px-6 lg:pl-28 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Right Section: Service Categories (Horizontal on Desktop, Collapsible on Mobile) */}
           <div className="lg:col-span-3 order-first lg:order-none">
            {footerServiceSections.map((section) => (
              <div key={section.id} className="mb-8 lg:mb-12 last:mb-0">
                <h3 className="hidden lg:block text-brand-orange text-lg font-semibold mb-4 pb-2 border-b border-brand-orange/50">
                  {section.title}
                </h3>

                <button
                  className="lg:hidden flex justify-between items-center w-full py-3 border-b border-gray-700 text-lg font-semibold text-brand-orange"
                  onClick={() => toggleMobileCategory(section.id)}
                >
                  {section.title}
                  {openMobileCategory === section.id ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </button>

                {/* Desktop Columns */}
                <div className="hidden lg:grid lg:grid-cols-4 gap-x-8 gap-y-4">
                  {section.desktopColumns.map((column, colIndex) => (
                    <ul key={colIndex} className="space-y-2">
                      {column.map((service) => (
                        <li key={service.href} className="flex items-center">
                          {serviceIcons[service.name]}
                          <Link
                            href={service.href}
                            className="text-gray-300 hover:text-brand-orange transition-colors text-sm"
                          >
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>

                {/* Mobile */}
                <ul
                  className={`space-y-2 ${openMobileCategory === section.id ? "block" : "hidden"} lg:hidden mt-4 lg:mt-0`}
                >
                  {getAllServicesForSection(section).map((service, index) => (
                    <li key={index} className="flex items-center">
                      {serviceIcons[service.name]}
                      <Link href={service.href} className="text-gray-300 hover:text-white transition-colors text-sm">
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {/* Left Column: Company Info, Contact, Quick Links */}
          <div className="lg:col-span-1 order-last lg:order-none">
            <div className="flex items-center space-x-2 mb-4 justify-center">
              {/* <Scale className="h-8 w-8 text-brand-orange" /> */}
              <Image
                        src="/assets/LD2.jpg"
                        alt="LOGO"
                        width={40}
                        height={40}
                        className="object-contain rounded-md"
                        priority
                />       
              <span className="text-xl font-bold ">Legal Dhara</span>
            </div>
            <p className="text-gray-300 text-sm mb-4 text-center">
              7th Floor, Rajani Bhawan,   
              <br />
              OPPOSITE Hight court,
              <br />
              Mahtma Gandhi Road,
              <br />
              Indore, Madhya Pradesh
            </p>
            <Link
              href="https://www.google.com/maps/place/Rajani+Bhawan/@22.7207549,75.8736217,21z/data=!3m1!5s0x3962fd5ccd4738b7:0x43f7ab3bc8c63ba!4m14!1m7!3m6!1s0x3962fd142adf6897:0x3cc0d44dd1e68c4b!2sHigh+Court+of+Madhya+Pradesh+Bench+at+Indore!8m2!3d22.7192447!4d75.873654!16s%2Fm%2F0p8zy6h!3m5!1s0x3962fd144b8f674d:0x4731b4be84a3e4ee!8m2!3d22.7207836!4d75.873646!16s%2Fg%2F11c54dv0sf?entry=ttu&g_ep=EgoyMDI1MTAwNy4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="flex  justify-center text-brand-orange hover:text-orange-300 transition-colors text-sm mb-6"
            >
              Open on Google Maps
              <ArrowRight className="ml-1 h-3 w-3" />
            </Link>

            <div className="flex space-x-4 mb-8 justify-center">
              <Facebook className="h-5 w-5 text-gray-300 hover:text-brand-orange cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-gray-300 hover:text-brand-orange cursor-pointer transition-colors" />
              <Linkedin className="h-5 w-5 text-gray-300 hover:text-brand-orange cursor-pointer transition-colors" />
            </div>

            {/* Quick Links (as per image, these are separate from main nav) */}
            <div className="mb-8">
              <ul className="space-y-2 text-center">
                <li>
                  <Link href="/about" className="text-gray-300 hover:text-brand-orange transition-colors text-sm">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-gray-300 hover:text-brand-orange transition-colors text-sm">
                    Blog
                  </Link>
                </li>
                {/* <li>
                  <Link href="/guides" className="text-gray-300 hover:text-brand-orange transition-colors text-sm">
                    Guides
                  </Link>
                </li> */}
              </ul>
            </div>

            {/* Have Questions? Contact Us */}
            <div>
              <h4 className="text-brand-orange text-sm font-semibold mb-2 text-center">Have questions?</h4>
              <Link href="/contact" className="text-gray-300 hover:text-brand-orange transition-colors text-sm flex justify-center">
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-600 mt-12 pt-8">
          <div className="text-center mb-4">
            <p className="text-gray-300 text-sm">
              By continuing this page you agree to our{" "}
              <Link href="/terms" className="text-brand-orange hover:text-orange-300 font-semibold underline">
                Terms & Conditions
              </Link>
              ,{" "}
              <Link href="/privacy" className="text-brand-orange hover:text-orange-300 font-semibold underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/refund" className="text-brand-orange hover:text-orange-300 font-semibold underline">
                Refund Policy
              </Link>
              .
            </p>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 text-sm">© 2025 Legal Dhara. All rights reserved.</div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/terms" className="text-gray-300 hover:text-brand-orange text-sm transition-colors">
                Terms of Service
              </Link>
              <Link href="/privacy" className="text-gray-300 hover:text-brand-orange text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link href="/refund" className="text-gray-300 hover:text-brand-orange text-sm transition-colors">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
