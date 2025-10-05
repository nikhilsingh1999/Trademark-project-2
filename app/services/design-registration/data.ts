import type { Service } from "@/lib/types"

const designRegistrationService: Service = {
    name: "Design Registration",
  title: "Design Registration",
  description: "Protect the visual appearance of your products with design registration services.",
  href: "/services/design-registration",
  icon: "Shapes",
  details: {
    overview: "Secure legal protection for the visual design of your products. Design registration protects the aesthetic aspects of articles including shape, configuration, pattern, and ornamentation.",
    keyFeatures: [
      {
        title: "Legal Protection",
        description: "Safeguards the unique visual design of your products.",
      },
      {
        title: "Exclusive Rights",
        description: "Grants exclusive rights to use the registered design.",
      },
      {
        title: "Market Advantage",
        description: "Enhances brand value and marketability of products.",
      },
      {
        title: "Global Recognition",
        description: "Design registration is recognized internationally.",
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
    faqs: [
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

export default designRegistrationService
