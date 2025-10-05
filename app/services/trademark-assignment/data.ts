import type { Service } from "@/lib/types"

const trademarkAssignmentService: Service = {
    name: "Trademark Assignment",
  title: "Trademark Assignment",
  description:
    "Transfer trademark ownership legally and securely with our comprehensive assignment services. Protect your interests in trademark transfers.",
  href: "/services/trademark-assignment",

  icon: "ArrowRightLeft",
  details: {
    overview:
      "Trademark assignment involves the legal transfer of trademark ownership from one party to another. Our expert team ensures all legal requirements are met, documentation is properly prepared, and the transfer is recorded with the trademark office to provide clear title and protection for both parties.",
    keyFeatures: [
        { title: "Legal Compliance", description: "Ensure all legal requirements for trademark transfer are met." },
        { title: "Documentation Preparation", description: "Prepare necessary assignment deeds and supporting documents." },
        { title: "Expert Guidance", description: "Receive professional advice throughout the assignment process." },
        { title: "Timely Processing", description: "Efficient handling to minimize delays in ownership transfer." },
    ],
    process: [
      {
        step: 1,
        title: "Initial Assessment",
        description: "Review trademark details and assignment requirements",
      },
      {
        step: 2,
        title: "Documentation",
        description: "Prepare assignment deed and supporting documents",
      },
      {
        step: 3,
        title: "Execution",
        description: "Complete assignment deed execution and notarization",
      },
      {
        step: 4,
        title: "Registration",
        description: "File with trademark office and obtain confirmation",
      },
    ],
    pricing: {
      basePrice: "₹15,000",
      governmentFees: "₹2,500",
      timeline: "4-6 weeks",
    },
    faqs: [
      {
        question: "What is trademark assignment?",
        answer:
          "Trademark assignment is the legal transfer of ownership rights in a trademark from the current owner (assignor) to a new owner (assignee).",
      },
      {
        question: "What documents are required for trademark assignment?",
        answer:
          "Key documents include the assignment deed, trademark certificate, identity proofs of both parties, and any supporting agreements or contracts.",
      },
      {
        question: "How long does the assignment process take?",
        answer:
          "The complete process typically takes 4-6 weeks, including documentation preparation, execution, and registration with the trademark office.",
      },
    ],
  },
}

export default trademarkAssignmentService
