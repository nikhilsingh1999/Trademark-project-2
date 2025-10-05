import type { Service } from "@/lib/types"

const logoDesignService: Service = {
    name: "Logo Design",
  title: "Logo Design",
  description:
    "Professional logo design services to create a memorable brand identity. Get custom logos that represent your business perfectly.",
  href: "/services/logo-design",
  icon: "Palette",
  details: {
    overview:
      "Create a powerful brand identity with our professional logo design services. Our experienced designers work closely with you to understand your brand vision and create logos that are memorable, scalable, and perfectly represent your business values and personality.",
    keyFeatures: [
        {
            title: "Custom Designs",
            description: "Unique logo designs tailored to your brand identity.",
        },
        {
            title: "Unlimited Revisions",
            description: "We offer unlimited revisions until you're completely satisfied.",
        },
        {
            title: "Multiple Formats",
            description: "Receive your logo in all necessary formats for web and print.",
        },
        {
            title: "Fast Turnaround",
            description: "Get your initial concepts within 5-7 business days.",
        },
    ],
    process: [
      {
        step: 1,
        title: "Brief & Research",
        description: "Understand your brand, target audience, and design preferences",
      },
      {
        step: 2,
        title: "Concept Creation",
        description: "Create initial logo concepts and design variations",
      },
      {
        step: 3,
        title: "Refinement",
        description: "Refine chosen concept based on your feedback",
      },
      {
        step: 4,
        title: "Final Delivery",
        description: "Deliver final logo files in all required formats",
      },
    ],
    pricing: {
      basePrice: "₹8,999",
      timeline: "5-7 days",
    },
    faqs: [
      {
        question: "How many logo concepts will I receive?",
        answer:
          "You'll receive 3-5 initial logo concepts to choose from, with unlimited revisions on your selected concept.",
      },
      {
        question: "What file formats will I receive?",
        answer:
          "You'll receive your logo in vector formats (AI, EPS, SVG) and raster formats (PNG, JPG) in various sizes and resolutions.",
      },
      {
        question: "Do you provide trademark search for logos?",
        answer:
          "Yes, we can conduct a basic trademark search to ensure your logo design doesn't conflict with existing trademarks.",
      },
    ],
    // Design-specific fields
    // deliverables: [
    //   "Logo in vector formats (AI, EPS, SVG)",
    //   "High-resolution PNG and JPG files",
    //   "Black and white versions",
    //   "Brand color palette",
    //   "Basic brand guidelines",
    // ],
    // revisions: -1, // Unlimited
    // formats: ["AI", "EPS", "SVG", "PNG", "JPG", "PDF"],
    // designTypes: ["Wordmark logos", "Symbol/Icon logos", "Combination logos", "Emblem logos", "Abstract logos"],
  },
}

export default logoDesignService
