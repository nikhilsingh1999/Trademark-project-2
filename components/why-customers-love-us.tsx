import { IndianRupee, LayoutDashboard, Headphones, Users, Sparkles } from "lucide-react"

export default function WhyCustomersLoveUs() {
  const stats = [
    { value: "10,000+", label: "Happy Clients", position: "top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2" },
    { value: "5,000+", label: "Businesses", position: "top-1/4 right-6 translate-x-1/2 -translate-y-1/2" },
    {
      value: "1,00,000+",
      label: "Company Incorporated",
      position: "bottom-1/4 left-1/4 translate-x-1/2 translate-y-1/2",
    },{
       value: "4+", label: "Years experience", position: "bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2" },
   
  ]

  const benefits = [
    {
      icon: <IndianRupee className="h-6 w-6" />,
      title: "Affordable Professional Services",
      description: "Proven legal and financial solutions with senior experts, ensuring value for your investment.",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Diverse Expert Network",
      description:
        "Talk to lawyers, chartered accountants (CAs), and company secretaries (CSs) to meet your legal and financial needs.",
    },
    {
      icon: <LayoutDashboard className="h-6 w-6" />,
      title: "Easy-to-Use Dashboard",
      description: "Streamlined navigation for service requests and tracking, making compliance simple.",
    },
    {
      icon: <Headphones className="h-6 w-6" />,
      title: "Quick Customer Support",
      description: "Queries are responded to within 24 hours*, ensuring timely assistance.",
    },
  ]

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-slate-100/50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#FFC24F]/10 to-[#1B4061]/5 rounded-full blur-3xl opacity-60 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-[#1B4061]/10 to-[#FFC24F]/5 rounded-full blur-3xl opacity-60 -z-10"></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-24">
        {/* Header */}
        {/* <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FFC24F]/20 to-[#1B4061]/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-[#FFC24F]/30">
            <Sparkles className="h-5 w-5 text-[#1B4061]" />
            <span className="text-sm font-bold text-[#1B4061] tracking-wide">OUR COMMITMENT</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-[#1B4061] to-[#1B4061]/80 bg-clip-text text-transparent mb-6 leading-tight">
            Why Customers Love Us?
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Discover the core reasons why businesses trust us for their legal and compliance needs.
          </p>
        </div> */}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side: Stats and Abstract Logo */}
          <div className="relative flex items-center justify-center h-[400px] md:h-[500px] lg:h-[600px] w-full">
            {/* Abstract Logo - Using SVG for a custom, scalable design */}
            <div className="absolute z-10">
              <svg
                width="200"
                height="200"
                viewBox="0 0 200 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-32 h-32 md:w-48 md:h-48 lg:w-64 lg:h-64 animate-pulse-slow"
              >
                <path
                  d="M100 0L125 50L100 100L75 50L100 0Z"
                  fill="#FFC24F"
                  className="origin-center transition-transform duration-500 ease-out hover:scale-110"
                />
                <path
                  d="M100 100L125 150L100 200L75 150L100 100Z"
                  fill="#1B4061"
                  className="origin-center transition-transform duration-500 ease-out hover:scale-110"
                />
                <path
                  d="M0 100L50 125L100 100L50 75L0 100Z"
                  fill="#FFC24F"
                  className="origin-center transition-transform duration-500 ease-out hover:scale-110"
                />
                <path
                  d="M200 100L150 125L100 100L150 75L200 100Z"
                  fill="#1B4061"
                  className="origin-center transition-transform duration-500 ease-out hover:scale-110"
                />
              </svg>
            </div>

            {/* Circular Dashed Path (Conceptual) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px] rounded-full border-2 border-dashed border-r-0 border-b-0 border-slate-300 animate-spin-slow"></div>
            </div>

            {/* Stats positioned around the circle */}
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`absolute bg-white/90 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg border border-white/50 hover:shadow-xl hover:scale-105 transition-all duration-300 z-20
                ${
                  index === 0
                    ? "top-[10%] left-[20%] md:top-[15%] md:left-[20%] lg:top-[10%] lg:left-[20%]"
                    : index === 1
                      ? "top-[10%] right-[20%] md:top-[15%] md:right-[20%] lg:top-[10%] lg:right-[20%]"
                      : index === 2
                        ? "bottom-[10%] left-[20%] md:bottom-[15%] md:left-[20%] lg:bottom-[10%] lg:left-[20%]"
                        : "bottom-[10%] right-[20%] md:bottom-[15%] md:right-[20%] lg:bottom-[10%] lg:right-[20%]"
                }
                transform -translate-x-1/2 -translate-y-1/2
                `}
              >
                <div className="text-2xl md:text-3xl font-bold text-[#1B4061] mb-1">{stat.value}</div>
                <div className="text-slate-600 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Right Side: Benefits List */}
          <div className="space-y-8 lg:pl-12">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-6 bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-xl hover:scale-[1.01] transition-all duration-300"
              >
                <div className="flex-shrink-0 p-4 rounded-full bg-gradient-to-br from-[#FFC24F] to-[#FFC24F]/90 text-[#1B4061] shadow-md group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-[#1B4061] mb-2">{benefit.title}</h3>
                  <p className="text-slate-700 leading-relaxed text-base">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
