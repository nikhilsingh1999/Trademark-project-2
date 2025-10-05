import type { Service } from "@/lib/types"

const provisionalPatentService: Service = {
  title: "Provisional Patent Application",
  name: "provisional-patent-application",
  description: "Secure early filing date for your invention with provisional patent application.",
  href: "/services/provisional-patent-application",
  icon: "Clock",
  details: {
    overview:
      "File a provisional patent application to establish an early priority date for your invention while you develop it further. This provides 12 months to file a complete application.",
    keyFeatures: [
   {    title: "Early Filing Date",
      description: "Secure a priority date for your invention.",
    },
    {
      title: "No Formal Claims Required",
      description: "File without detailed claims or prior art search.",
    },
    {
      title: "12-Month Validity",
      description: "Maintain priority while you refine your invention.",
    },
    {
      title: "Patent Pending Status",
      description: "Use 'Patent Pending' for marketing and discussions.",
    },
    ],
    process: [
      {
        step: 1,
        title: "Invention Documentation",
        description: "Document your invention concept and technical details.",
      },
      {
        step: 2,
        title: "Application Drafting",
        description: "Prepare provisional patent application with description.",
      },
      {
        step: 3,
        title: "Filing",
        description: "File the provisional application with patent office.",
      },
      {
        step: 4,
        title: "Priority Secured",
        description: "Receive filing receipt and priority date confirmation.",
      },
    ],
    pricing: {
      basePrice: "₹12,999",
      governmentFees: "₹1,600 - ₹8,000",
      timeline: "7-15 days",
    },
    faqs: [
      {
        question: "What is a provisional patent?",
        answer:
          "A provisional patent application establishes an early filing date without requiring a formal patent claim, examination, or prior art search.",
      },
      {
        question: "How long is provisional patent valid?",
        answer:
          "Provisional patent applications are valid for 12 months, during which you must file a complete application to maintain priority.",
      },
      {
        question: "Can I commercialize with provisional patent?",
        answer:
          "Yes, you can use 'Patent Pending' status for marketing, but remember that provisional patents don't provide enforceable rights.",
      },
    ],
  },
}

export default provisionalPatentService
