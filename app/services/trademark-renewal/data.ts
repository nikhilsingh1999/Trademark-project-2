import type { Service } from "@/lib/types"

const trademarkRenewalService: Service = {
    name: "Trademark Renewal",
  title: "Trademark Renewal",
  description:
    "Keep your trademark protection active with our comprehensive renewal services. Don't let your valuable brand assets expire.",
  href: "/services/trademark-renewal",
  
  icon: "RefreshCw",
  details: {
    overview:
      "Trademark renewal is essential to maintain your exclusive rights to your brand. Our expert team ensures your trademark remains protected by handling all renewal requirements, documentation, and deadlines. We provide timely reminders and complete renewal services to keep your intellectual property secure.",
    keyFeatures: [
        { title: "Timely Reminders", description: "We notify you well in advance of your trademark's renewal date." },
        { title: "Comprehensive Documentation", description: "We handle all necessary paperwork for a smooth renewal process." },
        { title: "Expert Guidance", description: "Our team provides professional advice on maintaining your trademark rights." },
        { title: "Hassle-Free Process", description: "We manage the entire renewal process, allowing you to focus on your business." },
    ],
    process: [
      {
        step: 1,
        title: "Renewal Assessment",
        description: "We review your trademark status and renewal requirements",
      },
      {
        step: 2,
        title: "Documentation",
        description: "Prepare and file all necessary renewal documents",
      },
      {
        step: 3,
        title: "Filing & Payment",
        description: "Submit renewal application with government fees",
      },
      {
        step: 4,
        title: "Confirmation",
        description: "Receive renewal certificate and updated records",
      },
    ],
    pricing: {
      basePrice: "₹8,000",
      governmentFees: "₹5,000",
      timeline: "2-4 weeks",
    },
    faqs: [
      {
        question: "When should I renew my trademark?",
        answer:
          "Trademarks must be renewed every 10 years from the date of registration. We recommend starting the renewal process 6 months before the expiry date to avoid any complications.",
      },
      {
        question: "What happens if I miss the renewal deadline?",
        answer:
          "There's a 6-month grace period after expiry where you can still renew with additional fees. After this period, your trademark may be removed from the register.",
      },
      {
        question: "Can I renew my trademark for specific classes only?",
        answer:
          "Yes, you can choose to renew your trademark for specific classes if you no longer need protection in all originally registered classes.",
      },
    ],
    // IP-specific fields
    // protectionDuration: "10 years (renewable)",
    // renewalRequired: true,
    // classificationSystem: "Nice Classification",
    // searchRequired: false,
  },
}

export default trademarkRenewalService
