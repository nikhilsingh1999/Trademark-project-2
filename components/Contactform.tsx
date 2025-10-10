'use client';

import React, { useState } from 'react';
import {  MessageSquare, Send, Headphones, Zap, CheckCircle } from 'lucide-react';
// import { Input  } from './ui/input';
// import { Button } from '@/components/ui/button';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function Contactform() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    reason: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  return (
    <section className=" py-16 px-4 md:px-8 lg:px-16 ">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Side - Services & Support Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-3 text-deep-blue">
                Need Help with Our Services?
              </h2>
              <p className="text-base md:text-lg text-deep-blue/80">
                Feel free to connect with us regarding any kind of support or service inquiry. We're here to help!
              </p>
            </div>

            {/* Services Support Cards */}
            <div className="space-y-4">
              <div className="p-5 rounded-xl backdrop-blur-sm bg-white/60 border border-white shadow-md">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-brand-orange shrink-0">
                    <Headphones className="w-5 h-5 text-deep-blue" />
                  </div>
                  <div>
                    <p className="font-semibold text-base mb-1 text-deep-blue">
                      Technical Support
                    </p>
                    <p className="text-sm text-deep-blue/70">
                      Having issues? Our support team is ready to assist you with any technical questions
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl backdrop-blur-sm bg-white/60 border border-white shadow-md">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-brand-orange shrink-0">
                    <Zap className="w-5 h-5 text-deep-blue" />
                  </div>
                  <div>
                    <p className="font-semibold text-base mb-1 text-deep-blue">
                      Service Inquiries
                    </p>
                    <p className="text-sm text-deep-blue/70">
                      Want to know more about our services? Ask us anything about what we offer
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl backdrop-blur-sm bg-white/60 border border-white shadow-md">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-brand-orange shrink-0">
                    <CheckCircle className="w-5 h-5 text-deep-blue" />
                  </div>
                  <div>
                    <p className="font-semibold text-base mb-1 text-deep-blue">
                      General Questions
                    </p>
                    <p className="text-sm text-deep-blue/70">
                      Any other questions? We're happy to help with whatever you need
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action Box */}
            <div className="p-6 rounded-xl bg-deep-blue">
              <div className="flex items-start gap-4">
                <MessageSquare className="w-6 h-6 text-brand-orange shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-lg mb-2 text-brand-orange">
                    Connect With Us
                  </p>
                  <p className="text-sm text-white/90 leading-relaxed">
                    Whether you need support, want to learn about our services, or have any questions - we're just a message away. Fill out the form and we'll get back to you within 24 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Compact Form */}
          <div className="w-full border border-black rounded-xl  lg:top-8">
            <div className="p-6 md:p-7 rounded-2xl shadow-xl bg-white">
              <div className="mb-5">
                <h3 className="text-xl md:text-2xl font-bold mb-1.5 text-deep-blue">
                  Quick Enquiry
                </h3>
                <p className="text-sm text-deep-blue/70">
                  We'll respond within 24 hours
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label 
                    htmlFor="name" 
                    className="block text-sm font-semibold mb-1.5 text-deep-blue"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border-2 border-deep-blue/20 focus:border-deep-blue/50 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label 
                    htmlFor="email" 
                    className="block text-sm font-semibold mb-1.5 text-deep-blue"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border-2 border-deep-blue/20 focus:border-deep-blue/50 focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label 
                    htmlFor="number" 
                    className="block text-sm font-semibold mb-1.5 text-deep-blue"
                  >
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="number"
                    name="number"
                    value={formData.number}
                    onChange={handleChange}
                    required
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border-2 border-deep-blue/20 focus:border-deep-blue/50 focus:outline-none transition-colors"
                    placeholder="+91 9876543210"
                  />
                </div>

                <div>
                  <label 
                    htmlFor="reason" 
                    className="block text-sm font-semibold mb-1.5 text-deep-blue"
                  >
                    How can we help? *
                  </label>
                  <textarea
                    id="reason"
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border-2 border-deep-blue/20 focus:border-deep-blue/50 focus:outline-none transition-colors resize-none"
                    placeholder="Describe your inquiry..."
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full py-3 px-5 rounded-lg font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] bg-deep-blue"
                >
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
          {/* <div className="space-y-8 animate-fade-in order-2 md:order-1">
                  <div className="bg-white p-6 lg:p-8 rounded-xl shadow-lg max-w-md lg:max-w-sm xl:max-w-md"
                 style={{ boxShadow: '0 4px 10px rgba(255, 255, 255, 0.3)' }}>
              <h3 className="text-xl font-semibold text-deep-blue mb-6 text-center">Get Expert Consultation</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full h-12"
                />
                <Input
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full h-12"
                />
                <Input
                  placeholder="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full h-12"
                />
                <Select onValueChange={(value) => setFormData({ ...formData, service: value })}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select Service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="trademark">Trademark Registration</SelectItem>
                    <SelectItem value="gst">GST Registration</SelectItem>
                    <SelectItem value="company">Company Registration</SelectItem>
                    <SelectItem value="tax">Tax Filing</SelectItem>
                    <SelectItem value="ipr">IPR Services</SelectItem>
                  </SelectContent>
                </Select>
                <Button type="submit" className="w-full h-12 bg-brand-orange hover:text-white text-gray-800 text-lg font-semibold">
                  Get Free Consultation
                </Button>
              </form>
            </div>
            </div> */}

        </div>
      </div>
    </section>
  );
}