'use client';

import React, { useState } from 'react';
import { MessageSquare, Send, Headphones, Zap, CheckCircle, ChevronDown } from 'lucide-react';
import Image from 'next/image';

export default function Contactform() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    countryCode: '+91'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
   <section className="py-16 px-4 md:px-8 lg:px-32">
  <div className="grid lg:grid-cols-2 gap-12 items-start">
    {/* Left Side - Image */}
    <div className="flex justify-center lg:justify-center">
      <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg">
          {/* <div className="absolute inset-0 rounded-full bg-yellow-100/50 blur-3xl"></div> */}
          <div className="relative aspect-square w-full">
            <Image
              src="/csp.jpg"
              alt="Professional business consultant illustration"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
    </div>

    {/* Right Side - Form */}
    <div className="flex justify-center lg:justify-center">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 border border-gray-200 w-full max-w-md">
        <div className="text-center mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-deep-blue mb-2">
            Talk To Our Experts
          </h3>
          <p className="text-lg md:text-xl font-semibold text-deep-blue">
            We're Here To Help You
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Name */}
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Enter Your Name*"
            className="w-full px-5 py-4 text-base rounded-xl border-2 border-gray-200 focus:border-deep-blue/50 focus:outline-none transition-colors placeholder:text-gray-400"
          />

          {/* Phone */}
          <div className="flex gap-2">
            <div className="relative w-1/3">
              <select
                name="countryCode"
                value={formData.countryCode}
                onChange={handleChange}
                className="appearance-none w-full h-full px-4 py-4 rounded-xl border-2 border-gray-200 focus:border-deep-blue/50 focus:outline-none bg-white cursor-pointer"
              >
                <option value="+91">IN (+91)</option>
                <option value="+1">US (+1)</option>
                <option value="+44">UK (+44)</option>
                <option value="+61">AU (+61)</option>
                <option value="+971">AE (+971)</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            </div>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="Enter your PhoneNo.*"
              className="flex-1 px-5 py-4 text-base rounded-xl border-2 border-gray-200 focus:border-deep-blue/50 focus:outline-none transition-colors placeholder:text-gray-400"
            />
          </div>

          {/* Email */}
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Enter your Email*"
            className="w-full px-5 py-4 text-base rounded-xl border-2 border-gray-200 focus:border-deep-blue/50 focus:outline-none transition-colors placeholder:text-gray-400"
          />

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 px-6 rounded-xl font-bold text-base text-white bg-brand-orange transition-all hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] shadow-lg"
          >
            Claim Your Free Consultation
          </button>

          {/* Privacy */}
          <p className="text-center text-sm text-gray-500 mt-4 px-2">
            Your Information Is Safe With Us. We Never Share Your Details.
          </p>
        </form>
      </div>
    </div>
  </div>
</section>

  );
}