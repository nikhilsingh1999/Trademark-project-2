import type { Service } from "@/lib/types"

const llpService: Service = {
    name: "Limited Liability Partnership",
  title: "Limited Liability Partnership",
  description: "Register your Limited Liability Partnership with professional guidance and complete documentation.",
  href: "/services/limited-liability-partnership",
  icon: "Users",
  details: {
    overview:
      "Establish your Limited Liability Partnership (LLP) with our expert services. LLP combines the benefits of partnership flexibility with limited liability protection for partners.",
    keyFeatures: [
        {
            title: "Limited Liability Protection",
            description: "Protects personal assets of partners from business liabilities.",
        },
        {
            title: "Flexible Management Structure",
            description: "Allows for flexible management and operational structures.",
        },
        {
            title: "Separate Legal Entity",
            description: "LLP is a separate legal entity distinct from its partners.",
        },
        {
            title: "No Minimum Capital Requirement",
            description: "No minimum capital requirement for LLP formation.",
        },
    ],
    process: [
      {
        step: 1,
        title: "Name Approval",
        description: "Reserve LLP name and obtain approval from MCA.",
      },
      {
        step: 2,
        title: "Documentation",
        description: "Prepare LLP incorporation documents and agreements.",
      },
      {
        step: 3,
        title: "Registration",
        description: "File LLP registration application with ROC.",
      },
      {
        step: 4,
        title: "Certificate",
        description: "Receive Certificate of Incorporation for LLP.",
      },
    ],
    pricing: {
      basePrice: "₹7,999",
      governmentFees: "₹500 - ₹2,000",
      timeline: "10-15 days",
    },
    faqs: [
      {
        question: "What is the minimum requirement for LLP?",
        answer: "Minimum 2 partners are required, with at least one designated partner being an Indian resident.",
      },
      {
        question: "What are the advantages of LLP?",
        answer:
          "Limited liability protection, operational flexibility, no minimum capital requirement, and separate legal entity status.",
      },
      {
        question: "Is LLP agreement mandatory?",
        answer: "Yes, LLP agreement is mandatory and must be filed within 30 days of incorporation.",
      },
    ],
  },
}

export default llpService
