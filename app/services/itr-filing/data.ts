import type { Service } from "@/lib/types"

const incomeTaxFilingService: Service = {
  name: "Income Tax Filing",  
  title: "Income Tax Filing",
  description:
    "Professional income tax return filing services for individuals and businesses. Maximize your refunds and ensure compliance with tax laws.",
  href: "/services/income-tax-filing",
  icon: "Calculator",
  details: {
    overview:
      "Our expert tax professionals handle your income tax return filing with precision and care. We ensure maximum deductions, timely filing, and full compliance with income tax regulations while helping you optimize your tax liability legally.",
    keyFeatures: [
        {
            title: "Expert Tax Preparation",
            description:
            "Ensuring you claim all eligible deductions and credits.",
        },
        {
            title: "Maximized Refunds",
            description:
            "We analyze your financial situation to maximize your tax refunds while ensuring compliance with all regulations.",
        },        {
            title: "Timely Filing",
            description:
            "We ensure your returns are filed on time to avoid penalties.",
        },
        {
            title: "Comprehensive Support",
            description:
            "we provide end-to-end assistance for a hassle-free experience.",
        },
    ],
    process: [
      {
        step: 1,
        title: "Document Collection",
        description: "Gather all necessary financial documents and tax papers",
      },
      {
        step: 2,
        title: "Return Preparation",
        description: "Prepare accurate tax return with maximum deductions",
      },
      {
        step: 3,
        title: "Review & Filing",
        description: "Review return details and file electronically",
      },
      {
        step: 4,
        title: "Acknowledgment",
        description: "Receive ITR-V and track refund status",
      },
    ],
    pricing: {
      basePrice: "₹2,999",
      governmentFees: "No government fees",
      timeline: "3-5 days",
    },
    faqs: [
      {
        question: "What is the deadline for income tax filing?",
        answer:
          "The deadline for individual taxpayers is July 31st of the assessment year. For businesses, it's September 30th or October 31st depending on the type.",
      },
      {
        question: "What documents do I need for tax filing?",
        answer:
          "You need Form 16, salary slips, bank statements, investment proofs, property documents, and other income-related documents.",
      },
      {
        question: "Can I file returns for previous years?",
        answer:
          "Yes, you can file belated returns within 2 years from the end of the relevant assessment year, subject to penalty.",
      },
    ],
    // Tax-specific fields
    // applicableFor: ["Salaried individuals", "Business owners", "Freelancers", "Senior citizens", "NRIs"],
    // taxSlabs: [
    //   { range: "Up to ₹2.5 lakh", rate: "0%" },
    //   { range: "₹2.5 - ₹5 lakh", rate: "5%" },
    //   { range: "₹5 - ₹10 lakh", rate: "20%" },
    //   { range: "Above ₹10 lakh", rate: "30%" },
    // ],
    // deductions: [
    //   "Section 80C - ₹1.5 lakh",
    //   "Section 80D - Medical insurance",
    //   "Section 24 - Home loan interest",
    //   "Section 80E - Education loan interest",
    // ],
    // filingDeadlines: [
    //   { type: "Individual taxpayers", deadline: "July 31" },
    //   { type: "Business/Professional", deadline: "September 30" },
    //   { type: "Company", deadline: "October 31" },
    // ],
  },
}

export default incomeTaxFilingService
