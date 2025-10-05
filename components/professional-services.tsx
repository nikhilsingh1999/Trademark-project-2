import { Scale, Calculator, AtSign, Building2, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const services = [
  {
    id: 1,
    icon: Scale,
    title: "Talk to Lawyer",
    description: "Provide legal advice, draft contracts, handle litigation, and offer legal representation.",
    color: "bg-yellow-400",
    href: "/services/lawyer",
  },
  {
    id: 2,
    icon: Calculator,
    title: "Talk to Chartered accountant",
    description: "Provide financial auditing, taxation advice, and financial planning services.",
    color: "bg-yellow-400",
    href: "/services/chartered-accountant",
  },
  {
    id: 3,
    icon: AtSign,
    title: "Talk to Company secretary",
    description:
      "Advisory on corporate governance, regulatory compliance, and secretarial services for businesses and enterprises.",
    color: "bg-yellow-400",
    href: "/services/company-secretary",
  },
  {
    id: 4,
    icon: Building2,
    title: "Talk to Intellectual Property Lawyer",
    description: "Assist with trademarks, copyrights, patents, and intellectual property protection and legal matters.",
    color: "bg-yellow-400",
    href: "/services/ip-lawyer",
  },
]

export default function ProfessionalServices() {
  return (
    <section className="w-full bg-gray-50 px-4 py-12 md:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center lg:mb-16">
          <h2 className="mx-auto max-w-4xl text-3xl font-bold text-deep-blue md:text-3xl lg:text-4xl lg:leading-tight font-sans">
            100+ Verified CA, CS, and Legal Experts Ready to Streamline Your Business Operations.
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Side - Illustration */}
          {/* Left Side - Illustration */}
<div className="flex justify-center lg:justify-start">
  <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg">
    <div className="absolute inset-0 rounded-full bg-yellow-100/50 blur-3xl"></div>
    <div className="relative aspect-square w-full">
      <Image
        src="/assets/v1.png"
        alt="Professional business consultant illustration"
        fill
        className="object-contain"
        priority
      />
      <div className="absolute bottom-2 left-2 bg-white/70 px-2 py-1 rounded text-xs text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Illustration by <a href="https://www.vecteezy.com/free-vector/working-man">Vecteezy</a>
      </div>
    </div>
  </div>
</div>

          {/* Right Side - Services */}
          <div className="space-y-2">
            {services.map((service) => (
              <Link
                key={service.id}
                href={service.href}
                className="group block transform cursor-pointer rounded-xl bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:bg-gradient-to-r hover:from-white hover:to-yellow-50 hover:shadow-xl hover:shadow-yellow-200/30 hover:border hover:border-yellow-200"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${service.color} group-hover:shadow-lg`}
                  >
                    <service.icon className="h-8 w-8 text-white transition-all duration-300 group-hover:scale-110" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="mb-2 text-xl font-bold text-deep-blue transition-colors duration-300 group-hover:text-yellow-600 font-inter">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed transition-colors duration-300 group-hover:text-slate-700 font-inter">
                      {service.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="flex-shrink-0">
                    <ChevronRight className="h-6 w-6 text-slate-400 transition-all duration-300 group-hover:text-yellow-600 group-hover:translate-x-1 group-hover:scale-110" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
