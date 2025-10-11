'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Users, Award, Shield, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    // Handle form submission
  };

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6 text-brand-orange" />,
      title: "Phone",
      details: ["+91 9424440004", "+91 80123 45678"],
      description: "Call us for immediate assistance"
    },
    {
      icon: <Mail className="h-6 w-6 text-brand-orange" />,
      title: "Email",
      details: ["info@trademarkfiling.in", "support@trademarkfiling.in"],
      description: "Send us your queries anytime"
    },
    {
      icon: <MapPin className="h-6 w-6 text-brand-orange" />,
      title: "Office Address",
      details: ["7th Floor, Rajani Bhawan, OPPOSITE Hight court"," Mahtma Gandhi Road, ", "Indore, Madhya Pradesh"],
      description: "Visit our office for in-person consultation"
    },
    {
      icon: <Clock className="h-6 w-6 text-brand-orange" />,
      title: "Business Hours",
      details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 10:00 AM - 4:00 PM"],
      description: "We're here when you need us"
    }
  ];

  const offices = [
    {
      city: "Indore",
      address: "7th Floor, Rajani Bhawan,OPPOSITE Hight court,Mahtma Gandhi Road,Indore, Madhya Pradesh",
      phone: "+91 9424440004",
      email: "info@trademarkfiling.in"
    },
    {
      city: "Delhi",
      address: "456 Corporate Plaza, Connaught Place, New Delhi - 110001",
      phone: "+91 98765 43211",
      email: "delhi@trademarkfiling.in"
    },
    {
      city: "Bangalore",
      address: "789 Tech Park, Koramangala, Bangalore - 560034",
      phone: "+91 98765 43212",
      email: "bangalore@trademarkfiling.in"
    },
    {
      city: "Chennai",
      address: "321 Business Center, T. Nagar, Chennai - 600017",
      phone: "+91 98765 43213",
      email: "chennai@trademarkfiling.in"
    }
  ];

  const faqs = [
    {
      question: "How quickly can you register my trademark?",
      answer: "Trademark registration typically takes 12-18 months. However, we file your application within 24-48 hours of receiving all documents."
    },
    {
      question: "What are your service charges?",
      answer: "Our pricing is transparent with no hidden costs. Trademark registration starts at ₹999, GST registration at ₹1,499. Contact us for detailed pricing."
    },
    {
      question: "Do you provide post-registration support?",
      answer: "Yes, we provide comprehensive post-registration support including renewal reminders, compliance updates, and ongoing legal assistance."
    },
    {
      question: "Can I track my application status?",
      answer: "Absolutely! We provide a dedicated client portal where you can track your application status in real-time with regular updates."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Hero Section with Modern Design */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-deep-blue/5 to-brand-orange/5"></div>
        <div className="container mx-auto px-4 md:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-brand-orange/10 px-4 py-2 rounded-full mb-6">
              <MessageCircle className="h-5 w-5 text-brand-orange" />
              <span className="text-brand-orange font-medium">Get In Touch</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-poppins text-deep-blue mb-6">
              Let's Start Your
              <span className="text-brand-orange"> Legal Journey</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Connect with India's most trusted legal experts. Get personalized solutions for all your business legal needs with 24/7 support and guaranteed results.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <Users className="h-8 w-8 text-brand-orange mx-auto mb-3" />
                <div className="text-3xl font-bold text-deep-blue">10K+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <Award className="h-8 w-8 text-brand-orange mx-auto mb-3" />
                <div className="text-3xl font-bold text-deep-blue">99%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <Shield className="h-8 w-8 text-brand-orange mx-auto mb-3" />
                <div className="text-3xl font-bold text-deep-blue">24/7</div>
                <div className="text-gray-600">Support</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <CheckCircle className="h-8 w-8 text-brand-orange mx-auto mb-3" />
                <div className="text-3xl font-bold text-deep-blue">5+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="p-8 shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-3xl text-deep-blue flex items-center font-poppins">
                <Send className="h-6 w-6 mr-3 text-brand-orange" />
                Send Us a Message
              </CardTitle>
              <p className="text-gray-600 mt-2">Fill out the form below and we'll get back to you within 24 hours</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Full Name *"
                    className="h-12 border-2 focus:border-brand-orange"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Phone Number *"
                    className="h-12 border-2 focus:border-brand-orange"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
                
                <Input
                  placeholder="Email Address *"
                  className="h-12 border-2 focus:border-brand-orange"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                
                <Select onValueChange={(value) => setFormData({ ...formData, service: value })}>
                  <SelectTrigger className="h-12 border-2 focus:border-brand-orange">
                    <SelectValue placeholder="Select Service *" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="trademark">Trademark Registration</SelectItem>
                    <SelectItem value="gst">GST Registration</SelectItem>
                    <SelectItem value="company">Company Registration</SelectItem>
                    <SelectItem value="ipr">IPR Services</SelectItem>
                    <SelectItem value="tax">Tax Filing</SelectItem>
                    <SelectItem value="compliance">Legal Compliance</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                
                <Textarea
                  placeholder="Tell us about your requirements..."
                  className="border-2 focus:border-brand-orange"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                
                <Button type="submit" className="w-full h-12 bg-gradient-to-r from-brand-orange to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold text-lg shadow-lg">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm hover:scale-105">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 bg-brand-orange/10 p-3 rounded-full">{info.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-deep-blue mb-2">{info.title}</h3>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-700 font-medium text-lg">{detail}</p>
                    ))}
                    <p className="text-gray-600 mt-2">{info.description}</p>
                  </div>
                </div>
              </Card>
            ))}

            {/* WhatsApp */}
            <Card className="p-6 bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-200 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center space-x-4">
                <div className="bg-green-500 p-3 rounded-full">
                  <MessageCircle className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-green-800">WhatsApp Support</h3>
                  <p className="text-green-700 font-medium text-lg">+91 94244 40004</p>
                  <p className="text-green-600">Get instant responses on WhatsApp</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
        </div>
      </section>

        {/* Office Locations */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-deep-blue mb-12">Our Office Locations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50 hover:scale-105">
                <CardContent className="space-y-4">
                  <h3 className="text-2xl font-bold text-deep-blue">{office.city}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start space-x-2">
                      <MapPin className="h-4 w-4 text-brand-orange mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{office.address}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-brand-orange" />
                      <span className="text-gray-700">{office.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-brand-orange" />
                      <span className="text-gray-700">{office.email}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

        {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-deep-blue mb-12">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-300 border-0 bg-white">
                <h3 className="text-xl font-bold text-deep-blue mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

        {/* CTA Section */}
      <section className="py-16 bg-deep-blue">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-4xl font-bold font-poppins mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8">Schedule a free consultation with our experts today</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-brand-orange hover:bg-orange-600 text-black px-8 py-4 text-lg">
                Book Free Consultation
              </Button>
              <Button size="lg" variant="outline" className="border-white text-black hover:bg-grey hover:text-deep-blue px-8 py-4 text-lg">
                Call Now: +91 9424440004
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}