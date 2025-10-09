import { Service } from "@/lib/types";

export const partnershipFirmRegistrationService: Service = {
  name: "Partnership Firm Registration Online in India",
  href: "/services/partnership-firm",
  description:
    "Register your partnership firm easily online in India with expert guidance. Get your partnership deed drafted, PAN application done, and start your business legally in just a few days.",
  icon: "Building2",
  price: "Starting from ₹1,499",
  timeline: "3–7 Business Days",
  zeroServiceCharges: false,
  details: {
    
    benefits: {
      title: "Benefits of Partnership Firm Registration",
      points: [
        "Easy and affordable to start and manage.",
        "Minimum compliance compared to LLP or Private Limited Company.",
        "Better decision-making through shared responsibility.",
        "Easy to raise funds or apply for loans.",
        "Legal recognition and protection for registered firms.",
      ],
    },

   process: [
      {
        step: 1,
        title: "Fill the Application Form",
        description:
          "Provide details of all partners and business information through our online registration form.",
      },
      {
        step: 2,
        title: "Draft the Partnership Deed",
        description:
          "Our experts will prepare a customized partnership deed outlining rights, duties, and profit-sharing ratios.",
      },
      {
        step: 3,
        title: "Notarization of Partnership Deed",
        description:
          "The deed is notarized by a public notary to make it legally valid and recognized.",
      },
      {
        step: 4,
        title: "Apply for PAN Card",
        description:
          "A separate PAN card for the partnership firm is applied for tax and legal compliance.",
      },
      {
        step: 5,
        title: "Register with Registrar of Firms (Optional)",
        description:
          "The partnership deed and other required documents are submitted to the Registrar of Firms for official registration.",
      },
      {
        step: 6,
        title: "Receive Registration Certificate",
        description:
          "Once approved, you receive the partnership registration certificate and can begin business operations.",
      },
    ],


     requiredDocuments: {
      initialDetails: [
        "All partners must provide valid identity and address proofs.",
        "Business address proof is mandatory for firm registration.",
      ],
      documentTypes: [
        {
          type: "For Partners",
          documents: [
            "PAN card of all partners",
            "Aadhaar card or any government-issued ID",
            "Passport-size photographs",
          ],
        },
        {
          type: "For Business Premises",
          documents: [
            "Proof of business address – Rent Agreement or Utility Bill",
            "NOC from property owner (if rented)",
          ],
        },
        {
          type: "For Registration",
          documents: [
            "Drafted Partnership Deed",
            "Notarized copy of the deed",
            "Firm PAN card (after application)",
          ],
        },
      ],
    },
    faqs: [
      {
        question: "Is partnership firm registration mandatory?",
        answer:
          "No, registration is optional, but a registered firm enjoys legal benefits like the ability to sue and be sued.",
      },
      {
        question: "How many partners are required to start a firm?",
        answer: "A minimum of 2 partners are required, and the maximum limit is 20.",
      },
      {
        question: "Can a partnership firm have a separate PAN card?",
        answer: "Yes, the firm gets its own PAN card after registration.",
      },
      {
        question:
          "Can a partnership firm be converted into LLP or Pvt Ltd Company later?",
        answer:
          "Yes, a registered partnership firm can be converted into an LLP or Private Limited Company anytime.",
      },
    ],
  },
};
