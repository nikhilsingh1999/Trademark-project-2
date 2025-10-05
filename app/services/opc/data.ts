import type { Service } from "@/lib/types"

const opcService: Service = {
   name: "One Person Company", 
  title: "One Person Company",
  description: "Register your One Person Company for solo entrepreneurs with limited liability protection.",
  href: "/services/one-person-company",
  icon: "User",
  details: {
    overview:
      "Perfect for solo entrepreneurs, One Person Company (OPC) provides the benefits of a private limited company with simplified compliance requirements and single-person ownership.",
    keyFeatures: [
        {
            title: "Limited Liability",
            description: "Protects personal assets from business liabilities.",
        },
        {
            title: "Single Ownership",
            description: "Allows a single person to own and manage the company.",
        },
        {
            title: "Separate Legal Entity",
            description: "OPC is a separate legal entity distinct from its owner.",
        },
        {
            title: "Simplified Compliance",
            description: "Less stringent compliance requirements compared to private limited companies.",
        },
    ],
    process: [
      {
        step: 1,
        title: "Eligibility Check",
        description: "Verify eligibility and reserve company name.",
      },
      {
        step: 2,
        title: "Documentation",
        description: "Prepare incorporation documents and nominee details.",
      },
      {
        step: 3,
        title: "Filing",
        description: "File OPC incorporation application with MCA.",
      },
      {
        step: 4,
        title: "Incorporation",
        description: "Receive OPC incorporation certificate.",
      },
    ],
    pricing: {
      basePrice: "₹7,999",
      governmentFees: "₹4,000 - ₹6,000",
      timeline: "12-18 days",
    },
    faqs: [
      {
        question: "Who can form an OPC?",
        answer:
          "Only Indian citizens and residents can form an OPC. A person can be a member of only one OPC at a time.",
      },
      {
        question: "Is a nominee required for OPC?",
        answer:
          "Yes, every OPC must have a nominee who will become the member in case of death or incapacity of the sole member.",
      },
      {
        question: "What are the compliance requirements?",
        answer:
          "OPC has relaxed compliance requirements compared to private limited companies, including exemptions from certain board meetings and audit requirements.",
      },
    ],
  },
}

export default opcService
