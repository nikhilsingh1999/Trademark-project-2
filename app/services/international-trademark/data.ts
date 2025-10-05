import type { Service } from "@/lib/types"

const internationTrademarkservice: Service = {
    name: "Internation Trademark Registration",
  title: "Internation Trademark Registration",
  description: "Secure legal protection for your brand across international markets with our comprehensive trademark registration services.",
  href: "/services/internation-trademark",
  icon: "Globe",
  details: {
    overview: "Expand your brand's reach with international trademark registration. Our services ensure your trademark is protected in multiple jurisdictions, safeguarding your brand identity globally.",
    keyFeatures: [
      {
        title: "Global Protection",
        description: "Register your trademark in multiple countries for worldwide protection.",
      },
      {
        title: "Brand Security",
        description: "Safeguard your brand against unauthorized use and infringement.",
      },
      {
        title: "Market Expansion",
        description: "Facilitates entry into new international markets with a registered trademark.",
      },
      {
        title: "Legal Support",
        description: "Expert legal assistance throughout the international registration process.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Design Assessment",
        description: "Evaluate your design for registrability and uniqueness.",
      },
      {
        step: 2,
        title: "Application Preparation",
        description: "Prepare design application with proper representations.",
      },
      {
        step: 3,
        title: "Filing & Examination",
        description: "File application and handle examination process.",
      },
      {
        step: 4,
        title: "Registration",
        description: "Receive design registration certificate.",
      },
    ],
    pricing: {
      basePrice: "₹6,999",
      governmentFees: "₹1,000 - ₹4,000",
      timeline: "12-18 months",
    },
    faq: [
      {
        question: "What can be registered as a design?",
        answer: "Any visual features of shape, configuration, pattern, ornamentation, or composition of lines or colors applied to an article can be registered.",
      },
      {
        question: "How long does design protection last?",
        answer: "Design registration is initially valid for 10 years and can be renewed for another 5 years, making it valid for a total of 15 years.",
      },
      {
        question: "What's the difference between design and trademark?",
        answer: "Design registration protects the visual appearance of products, while trademarks protect brand names, logos, and symbols used to identify goods or services.",
      },
    ],
    objectionGrounds: undefined,
    objectionVsOpposition: undefined,
    responseTimeline: undefined,
    detailedProcess: undefined,
    replyFees: undefined,
    whyChooseUs: undefined,
    whatIsTrademarkObjection: undefined
  },
}

export default internationTrademarkservice
