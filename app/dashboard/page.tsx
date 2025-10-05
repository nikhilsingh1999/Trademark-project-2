'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  FileText, 
  CreditCard, 
  Bell, 
  LogOut, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Download,
  Eye,
  Phone,
  Mail,
  Calendar
} from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [userPhone, setUserPhone] = useState('');

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const phone = localStorage.getItem('userPhone');
    
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }
    
    setUserPhone(phone || '');
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userPhone');
    router.push('/');
  };

  // Mock data
  const services = [
    {
      id: 'TM001',
      service: 'Trademark Registration',
      status: 'completed',
      date: '2024-01-15',
      amount: '₹999',
      paymentStatus: 'paid',
      description: 'Brand name "TechStart" registered successfully'
    },
    {
      id: 'GST002',
      service: 'GST Registration',
      status: 'in-progress',
      date: '2024-01-20',
      amount: '₹1,499',
      paymentStatus: 'paid',
      description: 'GST registration for manufacturing business'
    },
    {
      id: 'PVT003',
      service: 'Private Limited Company',
      status: 'pending',
      date: '2024-01-25',
      amount: '₹2,999',
      paymentStatus: 'pending',
      description: 'Company incorporation documents under review'
    }
  ];

  const notifications = [
    {
      id: 1,
      title: 'Trademark Certificate Ready',
      message: 'Your trademark certificate for "TechStart" is ready for download',
      date: '2024-01-28',
      type: 'success',
      read: false
    },
    {
      id: 2,
      title: 'GST Registration Update',
      message: 'Additional documents required for GST registration',
      date: '2024-01-27',
      type: 'warning',
      read: false
    },
    {
      id: 3,
      title: 'Payment Reminder',
      message: 'Payment pending for Private Limited Company registration',
      date: '2024-01-26',
      type: 'error',
      read: true
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'warning': return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'error': return <AlertCircle className="h-5 w-5 text-red-500" />;
      default: return <Bell className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-deep-blue">Welcome Back!</h1>
                <p className="text-gray-600">+91 {userPhone}</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout} className="text-red-600 border-red-600 hover:bg-red-50">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Services</p>
                  <p className="text-2xl font-bold text-deep-blue">3</p>
                </div>
                <FileText className="h-8 w-8 text-brand-orange" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-green-600">1</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">In Progress</p>
                  <p className="text-2xl font-bold text-blue-600">1</p>
                </div>
                <Clock className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending Payment</p>
                  <p className="text-2xl font-bold text-red-600">₹2,999</p>
                </div>
                <CreditCard className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="services" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="services">My Services</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          {/* Services Tab */}
          <TabsContent value="services">
            <Card>
              <CardHeader>
                <CardTitle>My Services</CardTitle>
                <CardDescription>Track the status of all your service applications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {services.map((service) => (
                    <div key={service.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-deep-blue">{service.service}</h3>
                            <Badge className={getStatusColor(service.status)}>
                              {service.status.replace('-', ' ')}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {service.date}
                            </span>
                            <span>ID: {service.id}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-deep-blue">{service.amount}</p>
                          <div className="flex space-x-2 mt-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            {service.status === 'completed' && (
                              <Button size="sm" className="bg-brand-orange hover:bg-orange-600">
                                <Download className="h-4 w-4 mr-1" />
                                Download
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments">
            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
                <CardDescription>View all your payments and pending dues</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {services.map((service) => (
                    <div key={service.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold text-deep-blue">{service.service}</h3>
                          <p className="text-sm text-gray-600">Order ID: {service.id}</p>
                          <p className="text-sm text-gray-500">{service.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-lg">{service.amount}</p>
                          <Badge className={getPaymentStatusColor(service.paymentStatus)}>
                            {service.paymentStatus}
                          </Badge>
                          {service.paymentStatus === 'pending' && (
                            <Button size="sm" className="mt-2 bg-brand-orange hover:bg-orange-600">
                              Pay Now
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Stay updated with your service progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div key={notification.id} className={`border rounded-lg p-4 ${!notification.read ? 'bg-blue-50 border-blue-200' : ''}`}>
                      <div className="flex items-start space-x-3">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1">
                          <h3 className="font-semibold text-deep-blue">{notification.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                          <p className="text-xs text-gray-500 mt-2">{notification.date}</p>
                        </div>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button className="bg-brand-orange hover:bg-orange-600 h-12">
                <FileText className="h-5 w-5 mr-2" />
                Apply for New Service
              </Button>
              <Button variant="outline" className="h-12">
                <Phone className="h-5 w-5 mr-2" />
                Contact Support
              </Button>
              <Button variant="outline" className="h-12">
                <Mail className="h-5 w-5 mr-2" />
                Send Documents
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}