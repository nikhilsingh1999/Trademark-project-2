import type { Service } from "@/lib/types"

const copyrightRegistrationService: Service = {
  name: "Copyright Registration",
  href: "/services/copyright-registration",
  description: "Protect your original literary, artistic, musical, or dramatic works with copyright registration.",
  icon: "Copyright",
  price: "Starting from $199",
  timeline: "3-4 Months",
  zeroServiceCharges: false,
  details: {
    introductoryText: "Copyright registration grants exclusive legal rights to creators of original works, preventing unauthorized reproduction, distribution, or adaptation. It's essential for authors, artists, musicians, and software developers to safeguard their intellectual creations.",
    keyFeatures: [
      { title: "Exclusive Rights", description: "Sole rights to reproduce and distribute your work." },
      { title: "Legal Protection", description: "Ability to take legal action against infringement." },
      { title: "Global Recognition", description: "International protection under various treaties." },
      { title: "Asset Creation", description: "Your creative work becomes a valuable asset." },
    ],
    howWeAssist: [
      {
        title: "Work Assessment",
        description: "We evaluate your work to determine its eligibility for copyright.",
      },
      {
        title: "Application Preparation",
        description: "Assistance in preparing and filing all necessary documents.",
      },
      {
        title: "Follow-up & Certification",
        description: "We handle communication with the Copyright Office until registration is complete.",
      },
    ],
    faq: [
      {
        question: "What types of works can be copyrighted?",
        answer: "Copyright protects original literary, dramatic, musical, and artistic works, including books, songs, films, paintings, software, and architectural designs.",
      },
      {
        question: "How long does copyright protection last?",
        answer: "Generally, copyright protection lasts for the lifetime of the author plus 60 years.",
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

export default copyrightRegistrationService
