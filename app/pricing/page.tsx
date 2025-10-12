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
    <div className="min-h-screen bg-[#071B34] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Choose Your Annual{' '}
            <span className="relative inline-block">
              <span className="text-[#EAB308]">Service Plan</span>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#EAB308] to-transparent"></div>
            </span>
          </h1>
          <p className="text-gray-400 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            Comprehensive yearly packages for all your intellectual property and legal needs. 
            Save more with our annual plans and get priority support.
          </p>
        </div>

        {/* Plan Toggle */}
        <div className="flex justify-center mb-20">
          <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-2 inline-flex border border-white/10 shadow-2xl">
            <div 
              className={`absolute top-2 bottom-2 rounded-xl bg-[#EAB308] transition-all duration-500 ease-out ${
                planType === 'one-year' ? 'left-2 right-[50%]' : 'left-[50%] right-2'
              }`}
            />
            <button
              onClick={() => setPlanType('one-year')}
              className={`relative z-10 px-10 py-4 rounded-xl font-bold transition-all duration-300 text-base ${
                planType === 'one-year'
                  ? 'text-[#071B34]'
                  : 'text-white hover:text-[#EAB308]'
              }`}
            >
              ONE YEAR
            </button>
            <button
              onClick={() => setPlanType('two-year')}
              className={`relative z-10 px-10 py-4 rounded-xl font-bold transition-all duration-300 text-base ${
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Silver Plan */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-700 rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 border border-gray-700 hover:border-gray-500 transition-all duration-500 shadow-xl">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="w-14 h-14 bg-gradient-to-br from-gray-600 to-gray-700 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">Silver</h3>
                  <p className="text-gray-400 text-sm">Professional services package</p>
                </div>
              </div>
              
              <div className="mb-8 pb-8 border-b border-gray-700">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-bold text-white">₹{currentPrices.silver.price}</span>
                  <span className="text-2xl text-gray-500">/-</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-gray-400 line-through text-lg">₹{currentPrices.silver.original}</span>
                  <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded-lg text-xs font-bold">
                    {currentPrices.silver.discount}
                  </span>
                </div>
                <p className="text-gray-400 text-sm">
                  Professional fees for {currentPrices.silver.duration.toLowerCase()}<br />
                  +18% GST, will incur Tax Credit
                </p>
              </div>

              <div className="mb-6">
                <div className="max-h-80 overflow-y-auto pr-2 custom-scrollbar ">
                  <ul className="space-y-3">
                    {features.silver.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-[#EAB308] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-gray-700 to-gray-800 hover:from-[#EAB308] hover:to-[#d9a507] text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#EAB308]/20 hover:scale-[1.02]">
                BUY NOW
              </button>
            </div>
          </div>

          {/* Gold Plan */}
          <div className="relative group lg:scale-105 lg:-my-4">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#EAB308] to-[#fbbf24] rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-20">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-2xl border-2 border-white">
                POPULAR
              </div>
            </div>
            <div className="relative bg-gradient-to-br from-[#0a2647] to-[#071B34] rounded-3xl p-8 border-2 border-[#EAB308] transition-all duration-500 shadow-2xl">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="w-14 h-14 bg-gradient-to-br from-[#EAB308] to-[#d9a507] rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-[#EAB308]/50">
                    <svg className="w-8 h-8 text-[#071B34]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">Gold</h3>
                  <p className="text-gray-400 text-sm">Professional services package</p>
                </div>
                <div className="bg-[#EAB308] text-[#071B34] px-3 py-1.5 rounded-lg text-xs font-bold">
                  Best Value
                </div>
              </div>
              
              <div className="mb-8 pb-8 border-b border-[#EAB308]/30">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-bold text-white">₹{currentPrices.gold.price}</span>
                  <span className="text-2xl text-gray-400">/-</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-gray-400 line-through text-lg">₹{currentPrices.gold.original}</span>
                  <span className="bg-[#EAB308]/20 text-[#EAB308] px-2 py-1 rounded-lg text-xs font-bold">
                    {currentPrices.gold.discount}
                  </span>
                </div>
                <p className="text-gray-400 text-sm">
                  Professional fees for {currentPrices.gold.duration.toLowerCase()}<br />
                  +18% GST, will incur Tax Credit
                </p>
              </div>

              <div className="mb-6">
                <div className="max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                  <ul className="space-y-3">
                    {features.gold.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-[#EAB308] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-white text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-[#EAB308] to-[#fbbf24] hover:from-[#fbbf24] hover:to-[#EAB308] text-[#071B34] font-bold py-4 rounded-xl transition-all duration-300 shadow-xl shadow-[#EAB308]/30 hover:shadow-[#EAB308]/50 hover:scale-[1.02]">
                BUY NOW
              </button>
            </div>
          </div>

          {/* Diamond Plan */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#EAB308] to-[#fbbf24] rounded-3xl blur opacity-10 group-hover:opacity-30 transition-opacity duration-500"></div>
            <div className="relative bg-gradient-to-br from-[#0a2647] to-[#071B34] rounded-3xl p-8 border border-[#EAB308]/50 hover:border-[#EAB308] transition-all duration-500 shadow-xl">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="w-14 h-14 bg-gradient-to-br from-[#EAB308]/20 to-[#d9a507]/20 rounded-2xl flex items-center justify-center mb-4 border-2 border-[#EAB308]/30">
                    <svg className="w-8 h-8 text-[#EAB308]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">Diamond</h3>
                  <p className="text-gray-400 text-sm">Professional services package</p>
                </div>
              </div>
              
              <div className="mb-8 pb-8 border-b border-[#EAB308]/30">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-bold text-white">₹{currentPrices.diamond.price}</span>
                  <span className="text-2xl text-gray-400">/-</span>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-gray-400 line-through text-lg">₹{currentPrices.diamond.original}</span>
                  <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded-lg text-xs font-bold">
                    {currentPrices.diamond.discount}
                  </span>
                </div>
                <p className="text-gray-400 text-sm">
                  Professional fees for {currentPrices.diamond.duration.toLowerCase()}<br />
                  +18% GST, will incur Tax Credit
                </p>
              </div>

              <div className="mb-6">
                <div className="max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                  <ul className="space-y-3">
                    {features.diamond.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-[#EAB308] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-[#EAB308] to-[#d9a507] hover:from-[#fbbf24] hover:to-[#EAB308] text-[#071B34] font-bold py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#EAB308]/20 hover:scale-[1.02]">
                BUY NOW
              </button>
            </div>
          </div>
        </div>

        {/* Trust Section */}
        <div className="mt-20 text-center">
  <div className=" flex sm:flex-row items-center  justify-center sm:gap-8 gap-4 bg-white/5 backdrop-blur-sm px-3 py-4 rounded-2xl border border-white/10 ">
    {/* Secure Payment */}
    <div className="flex items-center gap-2">
      <span className="text-2xl">🔒</span>
      <span className="text-gray-300 text-sm font-medium">Secure Payment</span>
    </div>

    {/* Divider (hidden on mobile) */}
    <div className=" sm:block w-px h-6 bg-white/20"></div>

    {/* Money-back Guarantee */}
    <div className="flex items-center gap-2">
      <span className="text-2xl">💯</span>
      <span className="text-gray-300 text-sm font-medium">Money-back Guarantee</span>
    </div>

    {/* Divider (hidden on mobile) */}
    <div className=" sm:block w-px h-6 bg-white/20"></div>

    {/* Priority Support */}
    <div className="flex items-center gap-2">
      <span className="text-2xl">🎯</span>
      <span className="text-gray-300 text-sm font-medium">Priority Support</span>
    </div>
  </div>
</div>

      </div>
    </div>
  );
}