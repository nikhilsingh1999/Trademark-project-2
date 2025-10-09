import { partnershipFirmRegistrationService } from "./data"
import ServiceHeroForm from "@/components/service-hero-form"

function PartnershipFirmPage() {

    const service = partnershipFirmRegistrationService

  return (
    <div className="min-h-screen bg-gradient-to-br from-rang via-white to-light-orange dark:from-gray-950 dark:via-gray-900 dark:to-deep-blue">
      <ServiceHeroForm service={service} />
    </div>
  )
}

export default PartnershipFirmPage
