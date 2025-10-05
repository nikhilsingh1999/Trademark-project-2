'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Shield, Clock, Users, CheckCircle, Search, Scale } from 'lucide-react';
import Image from 'next/image';

const HeroSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  return (
    <section className="relative bg-deep-blue  py-6 lg:py-16 lg:px-8 min-h-[70vh] flex flex-col justify-center">
      <div className=" mx-auto px-4  md:px-6 lg:px-8">
        {/* Centered Headings */}
        <div className="text-center mb-8 lg:mb-3 animate-fade-in">
          <h1 className="text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold  font-serif text-white leading-tight mb-4 lg:whitespace-nowrap">
            India's Best Value
            <span className="text-brand-orange"> ZERO Cost </span>
            <br className="lg:hidden" />
            Trademark Service
          </h1>
          <p className="text-lg lg:text-xl font-poppins text-gray-300 leading-relaxed max-w-4xl mx-auto">
            Connect with trusted experts to handle legal, tax, and compliance – stress-free
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
          {/* Left Side - Form (Desktop) / Right Side - Form (Mobile) */}
          <div className="space-y-8 animate-fade-in order-2 md:order-1">
            {/* Quick Form */}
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
          </div>

          {/* Right Side - Image (Desktop) / Left Side - Image (Mobile) */}
         <div className="relative flex justify-center md:justify-end order-1 md:order-2">
            <div className="relative">
              {/* Trust Badges Around Image */}
              <div className="absolute -top-4 left-16 lg:top-3 lg:left-16  md:-top-8 md:-left-4 bg-white rounded-full p-2 md:p-3 shadow-lg z-20 flex flex-col items-center">
                <Shield className="h-4 w-4 md:h-5 md:w-5 text-green-500" />
                <span className="text-xs font-semibold text-gray-700  text-center mt-1  md:block">Secure</span>
              </div>
              
              <div className="absolute -top-4 right-20 md:-top-8 md:-right-8 lg:top-3 lg:right-24 bg-white rounded-full p-2 md:p-3 shadow-lg z-20 flex flex-col items-center">
                <Clock className="h-4 w-4 md:h-5 md:w-5 text-blue-500" />
                <span className="text-xs font-semibold text-gray-700 block text-center mt-1  md:block">Fast</span>
              </div>
              
              <div className="absolute top-16 left-4  md:left-8  lg:top-2 lg:-left-28 bg-white rounded-full p-2 md:p-3 shadow-lg z-20 flex flex-col items-center">
                <Users className="h-4 w-4 md:h-5 md:w-5 text-purple-500" />
                <span className="text-xs font-semibold text-gray-700  text-center mt-1  md:block">Trusted</span>
              </div>

              {/* Demographic Bubbles Around Image */}
              <div className="absolute top-20 right-3 md:-right-2 md:top-28 bg-white/90 backdrop-blur-sm rounded-full p-2 md:p-3 shadow-lg z-20">
                <div className="text-center">
                  <div className="text-xs md:text-sm font-bold text-deep-blue">10K+</div>
                  <div className="text-xs text-gray-600  md:block">Clients</div>
                </div>
              </div>
              
              <div className="absolute top-1/3 left-8 md:-left-12 bg-white/90 backdrop-blur-sm rounded-full p-2 md:p-3 shadow-lg z-20">
                <div className="text-center">
                  <div className="text-xs md:text-sm font-bold text-brand-orange">99%</div>
                  <div className="text-xs text-gray-600  md:block">Success</div>
                </div>
              </div>
              
              <div className="absolute bottom-1/4 right-2 md:right-1  bg-white/90 backdrop-blur-sm rounded-full p-2 md:p-3 shadow-lg z-20">
                <div className="text-center">
                  <div className="text-xs md:text-sm font-bold text-purple-600">24/7</div>
                  <div className="text-xs text-gray-600  md:block">Support</div>
                </div>
              </div>
              
              <div className="absolute top-1/2 right-10 md:right-7 bg-gradient-to-r from-brand-orange to-yellow-400 rounded-full p-1 md:p-2 shadow-lg z-20">
                <CheckCircle className="h-5 w-5 md:h-5 md:w-5 text-white" />
              </div>
              
              <div className="absolute bottom-1/3 left-4 md:-left-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-1 md:p-2 shadow-lg z-20">
                <Scale className="h-5 w-5 md:h-5 md:w-5 text-white" />
              </div>

              {/* Main Image Container */}
              <div className="relative flex justify-center">
                {/* Background Half Circle */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-80 h-40 md:w-96 md:h-48 lg:w-[28rem] lg:h-56 xl:w-[32rem] xl:h-64 bg-gradient-to-br from-brand-orange via-orange-400-  rounded-t-full shadow-2xl animate-pulse"></div>
                
                {/* Decorative Rings */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-72 h-36 md:w-88 md:h-44 lg:w-[26rem] lg:h-52 xl:w-[30rem] xl:h-60  bg-gradient-to-br from-brand-orange via-orange-400 rounded-t-full animate-pulse"></div>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 h-32 md:w-80 md:h-40 lg:w-[24rem] lg:h-48 xl:w-[28rem] xl:h-56  bg-transparent rounded-t-full"></div>
                
                {/* Professional Business Person Image */}
                <div className="relative z-10 w-96 h-96 md:w-[26rem] md:h-[26rem] lg:w-[28rem] lg:h-[28rem] xl:w-[32rem] xl:h-[32rem] overflow-hidden flex items-center justify-center">
                  <Image
    src="/vv.png"
    alt="Professional Business Consultant"
    fill
    className="object-cover filter drop-shadow-2xl"
    priority // optional: loads image early
  />
                  
                  {/* Image Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/10 rounded-full"></div>
                </div>
              </div>

              {/* Search Bar */}
              <div className=" bg-white rounded-xl shadow-xl p-2 border border-gray-100 backdrop-blur-sm ">
                <div className="flex items-center space-x-3">
                  <Search className="h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Check trademark availability..."
                    className="flex-1 outline-none text-gray-700 bg-transparent"
                    disabled
                  />
                  <Button size="sm" className="bg-brand-orange hover:bg-orange-600 text-white px-4">
                    Check
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="mt-12 lg:mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 text-center max-w-4xl mx-auto">
          <div className="space-y-2">
            <div className="text-2xl lg:text-3xl font-bold text-deep-blue">10,000+</div>
            <div className="text-sm lg:text-base text-gray-600">Businesses Served</div>
          </div>
          <div className="space-y-2">
            <div className="text-2xl lg:text-3xl font-bold text-deep-blue">99%</div>
            <div className="text-sm lg:text-base text-gray-600">Success Rate</div>
          </div>
          <div className="space-y-2">
            <div className="text-2xl lg:text-3xl font-bold text-deep-blue">24/7</div>
            <div className="text-sm lg:text-base text-gray-600">Expert Support</div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-center">
              <CheckCircle className="h-6 w-6 lg:h-8 lg:w-8 text-green-500" />
            </div>
            <div className="text-sm lg:text-base text-gray-600">ISO Certified</div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default HeroSection;