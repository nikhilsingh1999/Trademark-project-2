import type { Service } from "@/lib/types"

const gstCancellationService: Service = {
  name: "GST Cancellation and Revocation",
  title: "GST Cancellation and Revocation",
  description: "Professional assistance for GST registration cancellation or revocation of cancelled registration.",
  href: "/services/gst-cancellation-revocation",
  icon: "XCircle",
  details: {
    overview: "Get expert assistance for GST registration cancellation when you discontinue business or revocation of cancelled GST registration when you want to resume operations.",
    keyFeatures: [
      {
        title: "Cancellation Assistance",
        description: "Professional help to cancel GST registration ",
      },
      {
        title: "Revocation Support",
        description: "Guidance to restore your GST registration ",
      },
      {
        title: "Documentation Help",
        description: "Assistance and submitting required documents for cancellation ",
      },
      {
        title: "Timely Processing",
        description: "Quick processing of cancellation or revocation applications to minimize disruptions.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Assessment",
        description: "Assess your situation and determine the appropriate process.",
      },
      {
        step: 2,
        title: "Documentation",
        description: "Prepare required documents and applications.",
      },
      {
        step: 3,
        title: "Submission",
        description: "Submit cancellation or revocation application.",
      },
      {
        step: 4,
        title: "Completion",
        description: "Receive confirmation of cancellation or revocation.",
      },
    ],
    pricing: {
      basePrice: "₹4,999",
      governmentFees: "No government fees",
      timeline: "15-30 days",
    },
    faqs: [
      {
        question: "When can I cancel GST registration?",
        answer: "You can cancel GST registration when you discontinue business, fall below turnover threshold, or transfer business to another person.",
      },
      {
        question: "What is GST revocation?",
        answer: "GST revocation is the process of restoring a cancelled GST registration when you want to resume business operations.",
      },
      {
        question: "What documents are required for cancellation?",
        answer: "Final return, stock details, pending tax liabilities clearance, and reason for cancellation are typically required.",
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

export default gstCancellationService
