import { useState, useEffect } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { ChatBot } from './ChatBot';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Home, Briefcase, Upload, History, User, CheckCircle, Phone, MapPin, DollarSign } from 'lucide-react';
import { mockAPI, Service } from '../lib/mockData';
import { toast } from 'sonner@2.0.3';
import { motion } from 'motion/react';

interface TechnicianDashboardProps {
  user: any;
  onLogout: () => void;
}

const menuItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'jobs', label: 'Assigned Jobs', icon: Briefcase },
  { id: 'upload', label: 'Upload Proof', icon: Upload },
  { id: 'history', label: 'History', icon: History },
  { id: 'profile', label: 'Profile', icon: User }
];

export function TechnicianDashboard({ user, onLogout }: TechnicianDashboardProps) {
  const [currentPage, setCurrentPage] = useState('home');
  const [services, setServices] = useState<Service[]>([]);
  const [completedServices, setCompletedServices] = useState<Service[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const servicesData = await mockAPI.services.getByTechnicianId(user.id);
      setServices(servicesData.filter(s => s.status !== 'completed'));
      setCompletedServices(servicesData.filter(s => s.status === 'completed'));
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load data');
    }
  };

  const handleAcceptJob = async (serviceId: string) => {
    await mockAPI.services.update(serviceId, { 
      status: 'accepted',
      technician_id: user.id 
    });
    toast.success('Job accepted successfully!');
    loadData();
  };

  const handleCompleteJob = async (serviceId: string) => {
    await mockAPI.services.update(serviceId, { status: 'completed' });
    toast.success('Job marked as completed!');
    loadData();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'accepted':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const totalEarnings = completedServices.length * 1500;

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardTitle className="text-sm text-gray-600">Pending Jobs</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-gray-900">
                    {services.filter(s => s.status === 'pending').length}
                  </p>
                </CardContent>
              </Card>
              <Card className="border-l-4 border-l-purple-500">
                <CardHeader>
                  <CardTitle className="text-sm text-gray-600">Active Jobs</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-gray-900">
                    {services.filter(s => s.status === 'accepted').length}
                  </p>
                </CardContent>
              </Card>
              <Card className="border-l-4 border-l-green-500">
                <CardHeader>
                  <CardTitle className="text-sm text-gray-600">Completed</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-gray-900">{completedServices.length}</p>
                </CardContent>
              </Card>
              <Card className="border-l-4 border-l-orange-500">
                <CardHeader>
                  <CardTitle className="text-sm text-gray-600">Total Earnings</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-gray-900">₹{totalEarnings.toLocaleString()}</p>
                </CardContent>
              </Card>
            </div>

            {/* Available Jobs */}
            <Card>
              <CardHeader>
                <CardTitle className="text-gray-900">Available Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {services.filter(s => s.status === 'pending').slice(0, 3).map((service) => (
                    <motion.div
                      key={service.id}
                      whileHover={{ scale: 1.01 }}
                      className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-gray-900 mb-2">{service.appliance}</h3>
                          <p className="text-sm text-gray-600 mb-3">{service.issue}</p>
                          <div className="flex flex-col gap-2 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              {service.address}
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4" />
                              {service.customer_phone}
                            </div>
                          </div>
                        </div>
                        <Badge className={getStatusColor(service.status) + ' border'}>
                          {service.status}
                        </Badge>
                      </div>
                      <Button
                        onClick={() => handleAcceptJob(service.id)}
                        className="w-full bg-[#0047FF] hover:bg-[#0039CC] text-white"
                      >
                        Accept Job
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'jobs':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">My Assigned Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {services.map((service) => (
                  <div
                    key={service.id}
                    className="bg-white border border-gray-200 rounded-2xl p-6"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-gray-900">{service.appliance}</h3>
                          <Badge className={getStatusColor(service.status) + ' border'}>
                            {service.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{service.issue}</p>
                        <div className="flex flex-col gap-2 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            {service.customer_name}
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            {service.customer_phone}
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {service.address}
                          </div>
                        </div>
                      </div>
                    </div>
                    {service.status === 'pending' && (
                      <Button
                        onClick={() => handleAcceptJob(service.id)}
                        className="bg-[#0047FF] hover:bg-[#0039CC] text-white"
                      >
                        Accept Job
                      </Button>
                    )}
                    {service.status === 'accepted' && (
                      <div className="flex gap-3">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                              <Upload className="w-4 h-4 mr-2" />
                              Upload Proof
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle className="text-gray-900">Upload Work Proof</DialogTitle>
                              <DialogDescription className="text-gray-600">
                                Upload photos or documents as proof of completed work
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                                <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                                <p className="text-sm text-gray-600">Click to upload photos/videos</p>
                                <input type="file" className="hidden" accept="image/*,video/*" />
                              </div>
                              <Button
                                onClick={() => handleCompleteJob(service.id)}
                                className="w-full bg-[#0047FF] hover:bg-[#0039CC] text-white"
                              >
                                Mark as Completed
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 'upload':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Upload Work Proof</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="max-w-md mx-auto">
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center mb-6">
                  <Upload className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-900 mb-2">Upload Photos or Videos</p>
                  <p className="text-sm text-gray-600 mb-4">Support: JPG, PNG, MP4 (Max 10MB)</p>
                  <Button className="bg-[#0047FF] hover:bg-[#0039CC] text-white">
                    Choose Files
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 'history':
        return (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-gray-900">Completed Jobs</CardTitle>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Total Earnings</p>
                  <p className="text-2xl text-green-600">₹{totalEarnings.toLocaleString()}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {completedServices.map((service) => (
                  <div
                    key={service.id}
                    className="bg-white border border-gray-200 rounded-xl p-4"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-gray-900 mb-1">{service.appliance}</h4>
                        <p className="text-sm text-gray-600 mb-2">{service.issue}</p>
                        <p className="text-xs text-gray-500">
                          Completed: {new Date(service.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge className="bg-green-100 text-green-700 border border-green-200 mb-2">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Completed
                        </Badge>
                        <p className="text-sm text-gray-900">₹1,500</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );

      case 'profile':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Profile Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <div>
                    <p className="text-gray-900">Verified Technician</p>
                    <p className="text-sm text-gray-600">Your account is verified</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Name</p>
                    <p className="text-gray-900">{user.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="text-gray-900">{user.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="text-gray-900">{user.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Rating</p>
                    <p className="text-gray-900">⭐ 4.8 / 5.0</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <DashboardLayout
        user={user}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onLogout={onLogout}
        menuItems={menuItems}
      >
        {renderContent()}
      </DashboardLayout>
      
      <ChatBot 
        userRole="technician" 
        userData={user}
        services={[...services, ...completedServices]}
      />
    </>
  );
}
