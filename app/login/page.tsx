'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Scale, Phone, Shield, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState(1); // 1: phone, 2: otp
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(0);
  
  // Demo credentials
  const DEMO_PHONE = '9876543210';
  const DEMO_OTP = '123456';

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(timer - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 10) {
      alert('Please enter a valid 10-digit phone number');
      return;
    }
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setStep(2);
      setTimer(30);
      setIsLoading(false);
      if (phone === DEMO_PHONE) {
        alert(`Demo OTP sent: ${DEMO_OTP}`);
      }
    }, 1500);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      alert('Please enter a valid 6-digit OTP');
      return;
    }
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      if (phone === DEMO_PHONE && otp === DEMO_OTP) {
        // Store login state
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userPhone', phone);
        router.push('/dashboard');
      } else {
        alert('Invalid OTP. Please try again.');
        setIsLoading(false);
      }
    }, 1500);
  };

  const handleResendOTP = () => {
    setTimer(30);
    alert(`Demo OTP resent: ${DEMO_OTP}`);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          {/* Logo and Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Scale className="h-12 w-12 text-brand-orange" />
            </div>
            <h1 className="text-2xl font-bold text-deep-blue">Trademark Filing</h1>
            <p className="text-gray-600 mt-2">Secure login with mobile OTP</p>
          </div>

          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-center text-deep-blue">
                {step === 1 ? 'Login to Your Account' : 'Verify OTP'}
              </CardTitle>
              <CardDescription className="text-center">
                {step === 1 
                  ? 'Enter your mobile number to receive OTP' 
                  : `OTP sent to +91 ${phone}`
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              {step === 1 ? (
                <form onSubmit={handleSendOTP} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Mobile Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <div className="absolute left-10 top-3 text-gray-500">+91</div>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        className="pl-16"
                        required
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-brand-orange hover:bg-orange-600"
                    disabled={isLoading || phone.length !== 10}
                  >
                    {isLoading ? 'Sending OTP...' : 'Send OTP'}
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOTP} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="otp">Enter OTP</Label>
                    <div className="relative">
                      <Shield className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="otp"
                        type="text"
                        placeholder="123456"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        className="pl-10 text-center text-lg tracking-widest"
                        required
                      />
                    </div>
                  </div>

                  <div className="text-center">
                    {timer > 0 ? (
                      <p className="text-sm text-gray-600">
                        Resend OTP in {formatTime(timer)}
                      </p>
                    ) : (
                      <button
                        type="button"
                        onClick={handleResendOTP}
                        className="text-sm text-brand-orange hover:underline"
                      >
                        Resend OTP
                      </button>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-brand-orange hover:bg-orange-600"
                    disabled={isLoading || otp.length !== 6}
                  >
                    {isLoading ? 'Verifying...' : 'Verify & Login'}
                  </Button>

                  <Button 
                    type="button" 
                    variant="outline"
                    className="w-full"
                    onClick={() => {setStep(1); setOtp(''); setTimer(0);}}
                  >
                    Change Mobile Number
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex items-center space-x-2 text-yellow-700 mb-2">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">Demo Credentials</span>
            </div>
            <div className="text-sm text-yellow-600 space-y-1">
              <p><strong>Phone:</strong> {DEMO_PHONE}</p>
              <p><strong>OTP:</strong> {DEMO_OTP}</p>
            </div>
          </div>

          {/* Support Links */}
          <div className="text-center mt-8 space-y-2">
            <p className="text-sm text-gray-600">
              Need help? <Link href="/contact" className="text-brand-orange hover:underline">Contact Support</Link>
            </p>
            <p className="text-xs text-gray-500">
              Secure login with OTP verification
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}