import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Award, Clock, Shield, Target, Eye, Heart } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const stats = [
    { number: "10,000+", label: "Happy Clients", icon: <Users className="h-8 w-8 text-brand-orange" /> },
    { number: "50+", label: "Expert Team", icon: <Award className="h-8 w-8 text-brand-orange" /> },
    { number: "5+", label: "Years Experience", icon: <Clock className="h-8 w-8 text-brand-orange" /> },
    { number: "99%", label: "Success Rate", icon: <Shield className="h-8 w-8 text-brand-orange" /> }
  ];

  const values = [
    {
      icon: <Target className="h-8 w-8 text-brand-orange" />,
      title: "Excellence",
      description: "We strive for excellence in every service we deliver, ensuring the highest quality standards."
    },
    {
      icon: <Shield className="h-8 w-8 text-brand-orange" />,
      title: "Trust & Security",
      description: "Your data and business information are completely secure with our ISO-certified processes."
    },
    {
      icon: <Heart className="h-8 w-8 text-brand-orange" />,
      title: "Customer First",
      description: "Every decision we make is centered around providing the best experience for our clients."
    },
    {
      icon: <Eye className="h-8 w-8 text-brand-orange" />,
      title: "Transparency",
      description: "Clear pricing, honest communication, and transparent processes - no hidden surprises."
    }
  ];

  const team = [
    {
      name: "Rajesh Sharma",
      position: "Founder & CEO",
      qualification: "CA, CS",
      experience: "15+ years",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      name: "Priya Patel",
      position: "Head of Legal",
      qualification: "LLB, LLM",
      experience: "12+ years",
      image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      name: "Amit Kumar",
      position: "Tax Consultant",
      qualification: "CA",
      experience: "10+ years",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300"
    },
    {
      name: "Sunita Singh",
      position: "Compliance Head",
      qualification: "CS, LLB",
      experience: "8+ years",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300"
    }
  ];

  const milestones = [
    { year: "2019", event: "Founded Trademark Filing with a vision to simplify legal processes" },
    { year: "2020", event: "Launched online platform and served our first 1,000 clients" },
    { year: "2021", event: "Expanded services to include GST and tax compliance" },
    { year: "2022", event: "Achieved ISO certification and crossed 5,000 clients milestone" },
    { year: "2023", event: "Introduced AI-powered document processing" },
    { year: "2024", event: "Celebrating 10,000+ satisfied clients across India" }
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-brand-orange text-white">About Us</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-deep-blue mb-6">
            India's Most Trusted Legal-Tech Platform
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            We're on a mission to make legal and compliance services accessible, affordable, and hassle-free for every business in India. Since 2019, we've been helping entrepreneurs and businesses navigate the complex world of legal compliance with ease.
          </p>
        </div>

        {/* Stats Section */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="flex justify-center">{stat.icon}</div>
                  <div className="text-3xl font-bold text-deep-blue">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="p-8 bg-light-orange border-brand-orange/20">
              <h2 className="text-2xl font-bold text-deep-blue mb-4 flex items-center">
                <Target className="h-6 w-6 mr-3 text-brand-orange" />
                Our Mission
              </h2>
              <p className="text-gray-700 leading-relaxed">
                To democratize access to legal and compliance services by leveraging technology, making it simple, fast, and affordable for every business to stay legally compliant and focus on growth.
              </p>
            </Card>
            
            <Card className="p-8 bg-blue-50 border-deep-blue/20">
              <h2 className="text-2xl font-bold text-deep-blue mb-4 flex items-center">
                <Eye className="h-6 w-6 mr-3 text-brand-orange" />
                Our Vision
              </h2>
              <p className="text-gray-700 leading-relaxed">
                To become India's leading legal-tech platform, empowering millions of entrepreneurs and businesses with seamless legal solutions while building a more compliant and transparent business ecosystem.
              </p>
            </Card>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-deep-blue mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="flex justify-center">{value.icon}</div>
                  <h3 className="text-xl font-semibold text-deep-blue">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-deep-blue mb-12">Meet Our Expert Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-deep-blue">{member.name}</h3>
                  <p className="text-brand-orange font-medium">{member.position}</p>
                  <p className="text-sm text-gray-600 mt-2">{member.qualification}</p>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {member.experience}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-16 bg-gray-50 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-center text-deep-blue mb-12">Our Journey</h2>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-20 text-right">
                  <Badge className="bg-brand-orange text-white">{milestone.year}</Badge>
                </div>
                <div className="flex-1 bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-gray-700">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mb-16">
          <Card className="p-8 bg-gradient-to-r from-deep-blue to-blue-800 text-white">
            <h2 className="text-3xl font-bold text-center mb-8">Why Choose Trademark Filing?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <Shield className="h-12 w-12 text-brand-orange mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">100% Secure</h3>
                <p className="text-gray-300">ISO certified processes with bank-level security for your data</p>
              </div>
              <div className="text-center">
                <Users className="h-12 w-12 text-brand-orange mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Expert Team</h3>
                <p className="text-gray-300">Qualified CAs, CSs, and legal experts with years of experience</p>
              </div>
              <div className="text-center">
                <Clock className="h-12 w-12 text-brand-orange mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Fast Processing</h3>
                <p className="text-gray-300">Streamlined processes to get your work done in record time</p>
              </div>
            </div>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-deep-blue mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of businesses who trust us with their legal and compliance needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-brand-orange hover:bg-orange-600">
              <Link href="/contact">Get Free Consultation</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-deep-blue text-deep-blue hover:bg-deep-blue hover:text-white">
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}