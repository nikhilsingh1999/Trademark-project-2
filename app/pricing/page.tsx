"use client"
import React, { useState } from 'react';

// TypeScript Types
type PlanType = 'one-year' | 'two-year';
type PlanTier = 'silver' | 'gold' | 'diamond';

interface PriceDetails {
  price: string;
  original: string;
  duration: string;
  discount: string;
}

interface PlanPricing {
  silver: PriceDetails;
  gold: PriceDetails;
  diamond: PriceDetails;
}

interface PricingPlans {
  'one-year': PlanPricing;
  'two-year': PlanPricing;
}

interface PlanFeatures {
  silver: string[];
  gold: string[];
  diamond: string[];
}

export default function PricingPage(): JSX.Element {
  const [planType, setPlanType] = useState<PlanType>('one-year');

  const plans: PricingPlans = {
    'one-year': {
      silver: {
        price: '19,999',
        original: '49,999',
        duration: 'One Year',
        discount: '60% OFF'
      },
      gold: {
        price: '39,999',
        original: '99,999',
        duration: 'One Year',
        discount: '60% OFF'
      },
      diamond: {
        price: '99,999',
        original: '199,999',
        duration: 'One Year',
        discount: '50% OFF'
      }
    },
    'two-year': {
      silver: {
        price: '35,999',
        original: '89,999',
        duration: 'Two Years',
        discount: '60% OFF'
      },
      gold: {
        price: '69,999',
        original: '179,999',
        duration: 'Two Years',
        discount: '61% OFF'
      },
      diamond: {
        price: '179,999',
        original: '359,999',
        duration: 'Two Years',
        discount: '50% OFF'
      }
    }
  };

  const baseFeatures = {
    silver: [
      'Unlimited Brand Name Searching',
      'Free Consult An Expert Advocate',
      'Unlimited New Trademark File',
      'You Can Choose Any 10 Service in A Year',
      'Upto 2 Examination Reply',
      'Upto 2 Objection Remove',
      'Upto 5 Hearing Attend',
      'Upto 2 Legal Notice',
      'Upto 5 Interlocutory Petition',
      'Upto 2 Opposition File',
      'Upto 2 Opposition Reply',
      'Upto 2 Rectification File',
      'Upto 2 Rectification Reply',
      'Upto 2 Trademark Renewal',
      'Only 1 Copyright Registration',
      'Only 1 Fssai Registration',
      'Only 1 ISO Registration',
      'Pay Only Govt. Fee'
    ],
    gold: [
      'You Can Choose Any 25 Service in A Year',
      'Unlimited Brand Name Searching',
      'Free Consult An Expert Advocate',
      'Unlimited New Trademark File',
      'Upto 5 Examination Reply',
      'Upto 5 Objection Remove',
      'Upto 10 Hearing Attend',
      'Upto 10 Legal Notice',
      'Upto 5 Interlocutory Petition',
      'Upto 5 Opposition File',
      'Upto 5 Opposition Reply',
      'Upto 5 Rectification File',
      'Upto 5 Rectification Reply',
      'Upto 5 Trademark Renewal',
      'Only 3 Copyright Registration',
      'Upto 2 Fssai Registration',
      'Upto 5 ISO Registration',
      'Pay Only Govt. Fee'
    ],
    diamond: [
      'You Can Choose Any 50 Service in A Year',
      'Unlimited Brand Name Searching',
      'Free Consult An Expert Advocate',
      'Unlimited New Trademark File',
      'Upto 15 Examination Reply',
      'Upto 15 Objection Remove',
      'Upto 20 Hearing Attend',
      'Upto 20 Legal Notice',
      'Upto 10 Interlocutory Petition',
      'Upto 10 Opposition File',
      'Upto 10 Opposition Reply',
      'Upto 10 Rectification File',
      'Upto 10 Rectification Reply',
      'Upto 10 Trademark Renewal',
      'Only 5 Copyright Registration',
      'Only 5 Fssai Registration',
      'Only 5 ISO Registration',
      'Pay Only Govt. Fee'
    ]
  };

  // Double the services for 2-year plan
  const features: PlanFeatures = planType === 'two-year' 
    ? {
        silver: baseFeatures.silver.map(feature => {
          const match = feature.match(/(\d+)/);
          if (match && !feature.includes('Choose Any')) {
            const num = parseInt(match[0]);
            return feature.replace(match[0], (num * 2).toString());
          }
          if (feature.includes('Choose Any')) {
            const match = feature.match(/(\d+)/);
            if (match) {
              const num = parseInt(match[0]);
              return feature.replace(match[0], (num * 2).toString());
            }
          }
          return feature;
        }),
        gold: baseFeatures.gold.map(feature => {
          const match = feature.match(/(\d+)/);
          if (match && !feature.includes('Choose Any')) {
            const num = parseInt(match[0]);
            return feature.replace(match[0], (num * 2).toString());
          }
          if (feature.includes('Choose Any')) {
            const match = feature.match(/(\d+)/);
            if (match) {
              const num = parseInt(match[0]);
              return feature.replace(match[0], (num * 2).toString());
            }
          }
          return feature;
        }),
        diamond: baseFeatures.diamond.map(feature => {
          const match = feature.match(/(\d+)/);
          if (match && !feature.includes('Choose Any')) {
            const num = parseInt(match[0]);
            return feature.replace(match[0], (num * 2).toString());
          }
          if (feature.includes('Choose Any')) {
            const match = feature.match(/(\d+)/);
            if (match) {
              const num = parseInt(match[0]);
              return feature.replace(match[0], (num * 2).toString());
            }
          }
          return feature;
        })
      }
    : baseFeatures;

  const currentPrices: PlanPricing = plans[planType];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#071B34] via-[#0a2442] to-[#071B34] py-12 md:py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-[#EAB308]/20 backdrop-blur-sm px-5 py-2.5 rounded-full mb-6 border border-[#EAB308]/30">
            <svg className="w-4 h-4 text-[#EAB308]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-[#EAB308] font-semibold text-sm tracking-wide">PRICING PLANS</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
            Choose Your Annual{' '}
            <span className="text-[#EAB308]">Service Plan</span>
          </h1>
          
          <p className="text-gray-400 text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-4">
            Comprehensive yearly packages for all your intellectual property and legal needs. 
            Save more with our annual plans and get priority support.
          </p>
        </div>

        {/* Plan Toggle */}
        <div className="flex justify-center mb-12 md:mb-16">
          <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-1.5 inline-flex border border-white/10 shadow-2xl">
            <div 
              className={`absolute top-1.5 bottom-1.5 rounded-xl bg-[#EAB308] transition-all duration-500 ease-out ${
                planType === 'one-year' ? 'left-1.5 right-[50%]' : 'left-[50%] right-1.5'
              }`}
            />
            <button
              onClick={() => setPlanType('one-year')}
              className={`relative z-10 px-8 md:px-12 py-3 md:py-4 rounded-xl font-bold transition-all duration-300 text-sm md:text-base ${
                planType === 'one-year'
                  ? 'text-[#071B34]'
                  : 'text-white hover:text-[#EAB308]'
              }`}
            >
              ONE YEAR
            </button>
            <button
              onClick={() => setPlanType('two-year')}
              className={`relative z-10 px-8 md:px-12 py-3 md:py-4 rounded-xl font-bold transition-all duration-300 text-sm md:text-base ${
                planType === 'two-year'
                  ? 'text-[#071B34]'
                  : 'text-white hover:text-[#EAB308]'
              }`}
            >
              TWO YEAR
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {/* Silver Plan */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-700 rounded-2xl blur opacity-10 group-hover:opacity-20 transition-opacity duration-500"></div>
            <div className="relative bg-white rounded-2xl p-6 border border-gray-200 hover:border-gray-300 transition-all duration-500 shadow-xl h-full flex flex-col">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center mb-3 shadow-sm">
                    <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#071B34] mb-1">Silver</h3>
                  <p className="text-gray-500 text-xs md:text-sm">Essential Package</p>
                </div>
              </div>
              
              <div className="mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl md:text-4xl font-bold text-[#071B34]">₹{currentPrices.silver.price}</span>
                  <span className="text-lg text-gray-500">/-</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-gray-400 line-through text-sm">₹{currentPrices.silver.original}</span>
                  <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-md text-xs font-bold">
                    {currentPrices.silver.discount}
                  </span>
                </div>
                <p className="text-gray-600 text-xs">
                  For {currentPrices.silver.duration.toLowerCase()}<br />
                  +18% GST (Tax Credit)
                </p>
              </div>

              <div className="mb-6 flex-grow">
                <div className="max-h-60 overflow-y-auto pr-2 space-y-2.5 custom-scrollbar" >
                  {features.silver.map((feature: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-[#EAB308] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700 text-xs leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full bg-[#071B34] hover:bg-[#0a2442] text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02]">
                BUY NOW
              </button>
            </div>
          </div>

          {/* Gold Plan - Featured */}
          <div className="relative group lg:scale-105">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#EAB308] to-[#fbbf24] rounded-2xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
              <div className="bg-gradient-to-r from-[#EAB308] to-[#fbbf24] text-[#071B34] px-4 py-1.5 rounded-full text-xs font-bold shadow-xl">
                MOST POPULAR
              </div>
            </div>
            <div className="relative bg-white rounded-2xl p-6 border-2 border-[#EAB308] transition-all duration-500 shadow-2xl h-full flex flex-col">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="w-12 h-12 bg-gradient-to-br from-[#EAB308] to-[#d9a507] rounded-xl flex items-center justify-center mb-3 shadow-lg shadow-[#EAB308]/30">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#071B34] mb-1">Gold</h3>
                  <p className="text-gray-500 text-xs md:text-sm">Popular Choice</p>
                </div>
                <div className="bg-[#EAB308] text-white px-2.5 py-1 rounded-lg text-xs font-bold">
                  Best Value
                </div>
              </div>
              
              <div className="mb-6 pb-6 border-b border-[#EAB308]/30">
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl md:text-4xl font-bold text-[#071B34]">₹{currentPrices.gold.price}</span>
                  <span className="text-lg text-gray-500">/-</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-gray-400 line-through text-sm">₹{currentPrices.gold.original}</span>
                  <span className="bg-[#EAB308]/20 text-[#EAB308] px-2 py-0.5 rounded-md text-xs font-bold">
                    {currentPrices.gold.discount}
                  </span>
                </div>
                <p className="text-gray-600 text-xs">
                  For {currentPrices.gold.duration.toLowerCase()}<br />
                  +18% GST (Tax Credit)
                </p>
              </div>

              <div className="mb-6 flex-grow">
                <div className="max-h-60 overflow-y-auto pr-2 space-y-2.5 custom-scrollbar" >
                  {features.gold.map((feature: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-[#EAB308] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700 text-xs leading-relaxed font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-[#EAB308] to-[#fbbf24] hover:from-[#fbbf24] hover:to-[#EAB308] text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-xl shadow-[#EAB308]/30 hover:shadow-[#EAB308]/50 hover:scale-[1.02]">
                BUY NOW
              </button>
            </div>
          </div>

          {/* Diamond Plan */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#EAB308] to-[#fbbf24] rounded-2xl blur opacity-10 group-hover:opacity-20 transition-opacity duration-500"></div>
            <div className="relative bg-white rounded-2xl p-6 border border-[#EAB308]/30 hover:border-[#EAB308] transition-all duration-500 shadow-xl h-full flex flex-col">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="w-12 h-12 bg-gradient-to-br from-[#EAB308]/20 to-[#fbbf24]/20 rounded-xl flex items-center justify-center mb-3 border border-[#EAB308]/30">
                    <svg className="w-6 h-6 text-[#EAB308]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-[#071B34] mb-1">Diamond</h3>
                  <p className="text-gray-500 text-xs md:text-sm">Premium Package</p>
                </div>
              </div>
              
              <div className="mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl md:text-4xl font-bold text-[#071B34]">₹{currentPrices.diamond.price}</span>
                  <span className="text-lg text-gray-500">/-</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-gray-400 line-through text-sm">₹{currentPrices.diamond.original}</span>
                  <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-md text-xs font-bold">
                    {currentPrices.diamond.discount}
                  </span>
                </div>
                <p className="text-gray-600 text-xs">
                  For {currentPrices.diamond.duration.toLowerCase()}<br />
                  +18% GST (Tax Credit)
                </p>
              </div>

              <div className="mb-6 flex-grow">
                <div className="max-h-60 overflow-y-auto pr-2 space-y-2.5 custom-scrollbar " >
                  {features.diamond.map((feature: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-[#EAB308] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700 text-xs leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full bg-[#071B34] hover:bg-[#0a2442] text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02]">
                BUY NOW
              </button>
            </div>
          </div>
        </div>

        {/* Trust Section */}
        <div className="mt-12 md:mt-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white/5 backdrop-blur-sm px-6 py-5 rounded-2xl border border-white/10 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 text-center sm:text-left">
              <span className="text-2xl">🔒</span>
              <span className="text-gray-300 text-sm font-medium">Secure Payment</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-center sm:text-left sm:border-l sm:border-r border-white/20">
              <span className="text-2xl">💯</span>
              <span className="text-gray-300 text-sm font-medium">Money-back Guarantee</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-center sm:text-left">
              <span className="text-2xl">🎯</span>
              <span className="text-gray-300 text-sm font-medium">Priority Support</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}