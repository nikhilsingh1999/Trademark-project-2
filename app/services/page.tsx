import Link from "next/link"
import { allServicesData } from "@/lib/services-data"
import { IconMap, type IconName } from "@/lib/icon-map"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"



export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen ">
      {/* Hero Section */}
      <section className="relative w-full py-10 md:py-32 lg:py-20 bg-deep-blue text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <svg className="w-full h-full" fill="none" viewBox="0 0 1200 600" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl font-serrif tracking-tight sm:text-5xl md:text-6xl lg:text-7xl leading-tight ">
            Empowering Your Business with Expert Services
          </h1>
          <p className="mt-6 text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto opacity-90">
            From intellectual property to comprehensive registrations and taxation, we provide tailored solutions to
            help you thrive.
          </p>
          <div className="mt-10">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              Explore All Services
            </Button>
          </div>
        </div>
      </section>

      {/* Services Content Section */}
      <main className="flex-1 container mx-auto py-12 md:px-6 lg:py-16">
        <div className="space-y-16 lg:px-32   md:px-12 " >
          {allServicesData.map((mainCategoryData) => {
            const MainIconComponent = IconMap[mainCategoryData.mainIcon as IconName]
            return (
              <section key={mainCategoryData.mainCategory} className="space-y-8">
                <div className="text-center">
                  <h2 className="flex items-center justify-center gap-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-deep-blue dark:text-gray-50">
                    {MainIconComponent && <MainIconComponent className="w-10 h-10 text-deep-blue" />}
                    {mainCategoryData.mainCategory}
                  </h2>
                  <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
                    {`Dive into our ${mainCategoryData.mainCategory} offerings, designed to secure and streamline your operations.`}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 xl:grid-cols-3">
                  {mainCategoryData.categories.map((categoryData) => {
                    const CategoryIconComponent = IconMap[categoryData.icon as IconName]
                    return (
                      <Card
                        key={categoryData.title}
                        className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                      >
                        <CardHeader className="bg-gray-50 dark:bg-gray-800 p-6 flex flex-row items-center gap-4">
                          {CategoryIconComponent && <CategoryIconComponent className="w-8 h-8 text-deep-blue" />}
                          <CardTitle className="text-2xl font-bold text-deep-blue dark:text-gray-50">
                            {categoryData.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                          <Accordion type="single" collapsible className="w-full">
                            {categoryData.services.map((service) => {
                              const ServiceIconComponent = IconMap[service.icon as IconName]
                              return (
                                <AccordionItem key={service.href} value={service.name}>
                                  <AccordionTrigger className="flex items-center justify-between py-3 text-base font-medium text-gray-700 dark:text-gray-300 hover:text-primary hover:no-underline">
                                    <div className="flex items-center gap-3">
                                      {ServiceIconComponent && (
                                        <ServiceIconComponent className="h-5 w-5 text-muted-foreground" />
                                      )}
                                      {service.name}
                                    </div>
                                  </AccordionTrigger>
                                  <AccordionContent className="pt-2 pb-4 text-sm text-muted-foreground">
                                    <p className="mb-3">{service.description}</p>
                                    <div className="flex items-center justify-between mb-3">
                                      <Badge variant="secondary" className="px-3 py-1 text-base font-semibold">
                                        {service.price}
                                      </Badge>
                                      <span className="text-sm text-gray-500 dark:text-gray-400">
                                        Timeline: {service.timeline}
                                      </span>
                                    </div>
                                    <Link href={service.href} passHref>
                                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                                        Learn More
                                      </Button>
                                    </Link>
                                  </AccordionContent>
                                </AccordionItem>
                              )
                            })}
                          </Accordion>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>
      </main>

      {/* CTA Section */}
      {/* <section className="w-full py-16 md:py-24 bg-primary text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">Ready to Get Started?</h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 opacity-90">
            Contact us today for a personalized consultation and let our experts guide you through the process.
          </p>
          <Button size="lg" variant="secondary" className="text-primary hover:bg-secondary/90">
            Contact Our Experts
          </Button>
        </div>
      </section> */}


      {/* CTA Section */}
        <div className="bg-light-orange rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-deep-blue mb-4">
            Need Help Choosing the Right Service?
          </h3>
          <p className="text-lg text-gray-700 mb-6">
            Our experts are here to guide you through the best options for your business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-brand-orange hover:bg-orange-600">
              <Link href="/contact">Talk to Expert</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-deep-blue text-deep-blue hover:bg-deep-blue hover:text-white">
              Schedule Consultation
            </Button>
          </div>
        </div>
    </div>
  )
}
