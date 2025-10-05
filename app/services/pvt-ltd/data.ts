import { Service } from "@/lib/types"

const privateLimitedCompanyService: Service = {
    name: "private-limited-company-registration",
  title: "Private Limited Company Registration",
  description:
    "Register your Private Limited Company with complete legal compliance and expert guidance. Get your business incorporated quickly and efficiently.",
  href: "/services/private-limited-company",
  icon: "Building2",
  details: {
    overview:
      "Private Limited Company registration provides your business with a separate legal identity, limited liability protection, and enhanced credibility. Our comprehensive service handles all aspects of incorporation, from name reservation to certificate issuance, ensuring full compliance with regulatory requirements.",
    keyFeatures: [
        {
            title: "Limited Liability",
            description: "Protects personal assets from business liabilities.",
        },
        {
            title: "Separate Legal Entity",
            description: "Company can own assets, incur liabilities, and sue or be sued.",
        },
        {
            title: "Credibility",
            description: "Enhances business reputation with clients and investors.",
        },
        {
            title: "Easy Fundraising",
            description: "Attracts investors and venture capital easily.",
        },
    ],
    process: [
      {
        step: 1,
        title: "Name Reservation",
        description: "Reserve your company name with the Ministry of Corporate Affairs",
      },
      {
        step: 2,
        title: "Documentation",
        description: "Prepare incorporation documents and obtain DSC/DIN",
      },
      {
        step: 3,
        title: "Filing",
        description: "File incorporation application with required documents",
      },
      {
        step: 4,
        title: "Incorporation",
        description: "Receive Certificate of Incorporation and PAN/TAN",
      },
    ],
    pricing: {
      basePrice: "₹15,999",
      governmentFees: "₹4,000",
      timeline: "10-15 days",
    },
    faqs: [
      {
        question: "What is the minimum capital required for a Private Limited Company?",
        answer:
          "There is no minimum capital requirement for Private Limited Company registration in India. You can start with any amount.",
      },
      {
        question: "How many directors are required?",
        answer: "A minimum of 2 directors and maximum of 15 directors are required for a Private Limited Company.",
      },
      {
        question: "What are the ongoing compliance requirements?",
        answer:
          "Annual filing of financial statements, board meetings, annual general meetings, and various regulatory filings are required.",
      },
    ],
    // Business-specific fields
    // complianceRequirements: [
    //   "Annual ROC filings",
    //   "Board meetings (minimum 4 per year)",
    //   "Annual General Meeting",
    //   "Maintenance of statutory registers",
    // ],
    // minimumCapital: "No minimum capital required",
    // shareholderLimits: {
    //   min: 2,
    //   max: 200,
    // },
    // annualCompliances: [
    //   "Annual Return filing",
    //   "Financial Statement filing",
    //   "Income Tax Return filing",
    //   "Board Resolution maintenance",
    // ],
    // taxBenefits: [
    //   "Lower corporate tax rates",
    //   "Deduction under Section 80C",
    //   "Carry forward of losses",
    //   "Tax planning opportunities",
    // ],
  },
}

export default privateLimitedCompanyService
