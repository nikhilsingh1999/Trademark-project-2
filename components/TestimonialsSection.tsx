'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Rajesh Kumar",
      company: "Tech Startup Founder",
      content: "Excellent service! Got my trademark registered in just 15 days. The team was very professional and guided me through every step. Highly recommend their zero-cost trademark service.",
      rating: 5,
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Priya Sharma",
      company: "E-commerce Business Owner",
      content: "Best decision to choose RegisterKaro for our company registration. Hassle-free process and great customer support. They handled everything professionally and efficiently.",
      rating: 5,
      image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Amit Patel",
      company: "Manufacturing Business",
      content: "Their GST registration service saved us so much time and effort. Highly recommend for all business registration needs. The team is knowledgeable and responsive.",
      rating: 5,
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Sunita Singh",
      company: "Retail Chain Owner",
      content: "Outstanding service for IPR protection. They helped us secure our patents and trademarks efficiently. Professional team with deep expertise in intellectual property law.",
      rating: 5,
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Vikram Gupta",
      company: "Software Company CEO",
      content: "Comprehensive legal compliance services that keep our business running smoothly. Their proactive approach to compliance management is exceptional.",
      rating: 5,
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
  };

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-30 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"></div>
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-gray-800">What Our Clients</span>
                <br />
                <span className="text-gray-800">Have To Say</span>
              </h2>
            </div>

            <div className="space-y-4">
              <p className="text-2xl md:text-3xl">
                <span className="font-bold text-deep-blue">Legal</span>
                <span className="font-bold text-brand-orange">Dhara</span>
                <span className="text-gray-700"> is used by tens of thousands of founders to start, manage, and grow their business</span>
              </p>
            </div>

            <div className="space-y-3">
              <div className="text-3xl font-bold">
                <span className="text-brand-orange">20,000+</span>
                <span className="text-deep-blue"> Happy Customers</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm">
                  <svg className="w-8 h-8" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-bold text-lg">4.5</span>
                      <div className="flex">
                        {[...Array(4)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                        <Star className="h-4 w-4 text-gray-300 fill-current" />
                      </div>
                    </div>
                    <a href="#" className="text-sm text-brand-bg-brand-orange hover:underline">See all our reviews</a>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              We are one of India's highest rated service provider, we are known for completing Business incorporations and other compliance services in record time, don't have to believe us, read it by yourselves
            </p>

            <p className="text-sm text-gray-700 font-medium">
              Legal-Dhara is a startup India registered company
            </p>
          </div>

          {/* Right side - Testimonial cards */}
          <div className="relative">
            {/* Decorative profile images in background */}
            

            {/* Main testimonial card */}
            <div className="relative">
                <Card className="bg-white shadow-2xl rounded-3xl overflow-hidden border-0">
                <CardContent className="p-0">
                  <div className="relative h-[420px] md:h-[400px]">
                    {testimonials.map((testimonial, index) => (
                      <div
                        key={index}
                        className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                          index === currentIndex
                            ? 'opacity-100 translate-x-0'
                            : index < currentIndex
                            ? 'opacity-0 -translate-x-full'
                            : 'opacity-0 translate-x-full'
                        }`}
                      >
                        <div className="h-full flex flex-col p-6 md:p-8">
                          {/* Header */}
                          <div className="flex items-center gap-3 mb-4">
                            <svg className="w-8 h-8" viewBox="0 0 24 24">
                              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                            </svg>
                            <div>
                              <div className="text-xs text-gray-500">Posted on</div>
                              <div className="font-bold text-blue-600">Google</div>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="flex-1 flex flex-col justify-center">
                            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                              {testimonial.content}
                            </p>
                          </div>

                          {/* Footer with profile */}
                          <div className="flex items-center gap-3 pt-4 border-t mt-4">
                            <div className="relative">
                              <div className="w-14 h-14 rounded-full overflow-hidden border-4 border-brand-orange shadow-lg">
                                <img 
                                  src={testimonial.image} 
                                  alt={testimonial.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                                <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                              </div>
                            </div>
                            <div>
                              <div className="font-bold text-base text-gray-800">{testimonial.name}</div>
                              <div className="text-brand-orange font-medium text-sm">{testimonial.company}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Navigation buttons */}
              <div className="absolute bottom-6 right-6 flex gap-3 z-20">
                <button
                  onClick={prevSlide}
                  className="w-12 h-12 rounded-full bg-brand-orange hover:bg-orange-600 text-white shadow-lg transition-all duration-300 flex items-center justify-center hover:scale-110"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={nextSlide}
                  className="w-12 h-12 rounded-full bg-brand-orange hover:bg-orange-600 text-white shadow-lg transition-all duration-300 flex items-center justify-center hover:scale-110"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;