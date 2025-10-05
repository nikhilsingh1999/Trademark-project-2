import type { Service } from "@/lib/types"

interface ServiceDetails {
  introductoryText: string
  keyFeatures: { title: string; description: string }[]
  howWeAssist: { title: string; description: string }[]
  faq: { question: string; answer: string }[]
}

const trademarkSearchService: Service = {
  name: "Trademark Search",
  href: "/services/trademark-search",
  description: "Conduct a comprehensive trademark search to ensure your brand name is unique and available.",
  icon: "Trademark",
  price: "Starting from $49",
  timeline: "1-2 Business Days",
  zeroServiceCharges: false,
  details: {
    introductoryText:
      "A thorough trademark search is the first crucial step before applying for trademark registration. It helps identify existing trademarks that might be similar to yours, preventing potential conflicts and objections. Our experts use advanced tools to conduct a detailed search across all relevant classes.",
    keyFeatures: [
      { title: "Comprehensive Search", description: "Detailed search across all 45 trademark classes." },
      { title: "Conflict Analysis", description: "Identify potential conflicts with existing marks." },
      { title: "Expert Report", description: "Receive a detailed report with recommendations." },
      { title: "Fast Turnaround", description: "Get your search report quickly." },
    ],
    howWeAssist: [
      {
        title: "Initial Consultation",
        description: "Discuss your brand and business to understand your needs.",
      },
      {
        title: "Extensive Database Search",
        description: "Our team performs a thorough search in the official trademark database.",
      },
      {
        title: "Detailed Report Generation",
        description: "We provide a comprehensive report on the availability and risks.",
      },
      {
        title: "Strategy & Next Steps",
        description: "Guidance on how to proceed with registration based on the search results.",
      },
    ],
    faq: [
      {
        question: "Why is a trademark search important?",
        answer:
          "A trademark search helps you determine if your desired trademark is already in use or too similar to an existing one, preventing costly legal disputes and rejections later.",
      },
      {
        question: "How long does a trademark search take?",
        answer: "Typically, a comprehensive trademark search report is provided within 1-2 business days.",
      },
    ],
  },
}

export default trademarkSearchService
