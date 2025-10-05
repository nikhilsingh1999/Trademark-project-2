import type { Service } from "@/lib/types"

const patentRegistrationService: Service = {
    name: "Patent Registration",
  title: "Patent Registration",
  description: "Complete patent registration services for inventions with expert guidance and support.",
  href: "/services/patent-registration",
  icon: "Award",
  details: {
    overview:
      "Comprehensive patent registration services to protect your inventions. Our experts handle the entire process from application drafting to grant, ensuring maximum protection for your intellectual property.",
    keyFeatures: [
        {
            title: "Expert Guidance",
            description: "Professional assistance throughout the patent registration process.",
        },
        {
            title: "Comprehensive Search",
            description: "Thorough prior art search to assess patentability.",
        },
        {
            title: "Application Drafting",
            description: "Detailed and precise drafting of patent applications.",
        },
        {
            title: "Prosecution Support",
            description: "Handling all communications with the patent office.",
        },
    ],
    process: [
      {
        step: 1,
        title: "Invention Assessment",
        description: "Evaluate patentability and conduct prior art search.",
      },
      {
        step: 2,
        title: "Application Drafting",
        description: "Prepare comprehensive patent application with claims.",
      },
      {
        step: 3,
        title: "Filing & Prosecution",
        description: "File application and handle examination process.",
      },
      {
        step: 4,
        title: "Grant & Maintenance",
        description: "Secure patent grant and manage renewal requirements.",
      },
    ],
    pricing: {
      basePrice: "₹45,999",
      governmentFees: "₹8,000 - ₹1,60,000",
      timeline: "18-36 months",
    },
    faqs: [
      {
        question: "What can be patented in India?",
        answer:
          "Inventions that are new, involve an inventive step, and are capable of industrial application can be patented, excluding certain categories like business methods and software per se.",
      },
      {
        question: "How long does patent protection last?",
        answer:
          "Patents in India are valid for 20 years from the filing date, subject to payment of annual renewal fees.",
      },
      {
        question: "What rights does a patent provide?",
        answer:
          "A patent gives the owner exclusive rights to make, use, sell, and import the patented invention, and to license these rights to others.",
      },
    ],
  },
}

export default patentRegistrationService
