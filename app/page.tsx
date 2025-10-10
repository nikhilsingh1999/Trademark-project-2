import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CTASection from '@/components/CTASection';
import WhyChooseUs from '@/components/WhyChooseUs';
import HowItWorksSection from '@/components/HowItWorksSection';
import ExpertsCTA from '@/components/ExpertsCTA';
import ProfessionalServices from '@/components/professional-services';
import WhyCustomersLoveUs from '@/components/why-customers-love-us';
import ProfessionalSupport from '@/components/ProfessionalSupport';
import Contactform from '@/components/Contactform';

export default function Home() {

  return (
    <div className="space-y-0 lg:px-0 ">
      {/* Hero Section */}
      <HeroSection />

      <ProfessionalServices />

      {/* Services Section */}
      <HowItWorksSection />
      <ServicesSection />

      <ProfessionalSupport />
      <Contactform />
     


      {/* Testimonials Section */}
      {/* Experts CTA Section */}
      
      <WhyChooseUs />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <ExpertsCTA />
      <WhyCustomersLoveUs />

      {/* Why Customers Love Us Section */}
      
      {/* CTA Section */}
      <CTASection />
    </div>
  );
}