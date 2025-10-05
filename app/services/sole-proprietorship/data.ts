import type { Service } from "@/lib/types"

const soleProprietorshipService: Service = {
  name: "Sole Proprietorship",
  title: "Sole Proprietorship",
  description: "Register your sole proprietorship business with proper documentation and compliance setup.",
  href: "/services/sole-proprietorship",
  icon: "UserCheck",
  details: {
    overview:
      "Start your individual business with sole proprietorship registration. This is the simplest form of business organization where you have complete control and ownership of your business.",
    keyFeatures: [
      {title: "Easy Setup", description: "Quick and simple registration process."},
      {title: "Full Control", description: "You have complete authority over business decisions."},
      {title: "Minimal Compliance", description: "Less regulatory burden compared to other business structures."},
      {title: "Tax Benefits", description: "Profits are taxed as personal income, which can be beneficial."},  
    ],
    process: [
      {
        step: 1,
        title: "Business Planning",
        description: "Plan your business structure and requirements.",
      },
      {
        step: 2,
        title: "Registration",
        description: "Complete necessary registrations and licenses.",
      },
      {
        step: 3,
        title: "Documentation",
        description: "Prepare business documents and agreements.",
      },
      {
        step: 4,
        title: "Compliance Setup",
        description: "Set up accounting and compliance systems.",
      },
    ],
    pricing: {
      basePrice: "₹2,999",
      governmentFees: "₹500 - ₹2,000",
      timeline: "5-10 days",
    },
    faqs: [
      {
        question: "What is sole proprietorship?",
        answer:
          "Sole proprietorship is a business owned and operated by one individual where there's no legal distinction between the owner and the business.",
      },
      {
        question: "What registrations are required?",
        answer:
          "Depending on your business, you may need GST registration, professional tax registration, and relevant business licenses.",
      },
      {
        question: "What are the limitations?",
        answer:
          "Unlimited personal liability, difficulty in raising capital, and limited business credibility compared to incorporated entities.",
      },
    ],
  },
}

export default soleProprietorshipService
