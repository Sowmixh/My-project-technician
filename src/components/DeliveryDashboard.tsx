import { useState, useEffect } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { ChatBot } from './ChatBot';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Home, Truck, CheckCircle, History, User, MapPin, Phone, Package } from 'lucide-react';
import { mockAPI, Order, Delivery } from '../lib/mockData';
import { toast } from 'sonner@2.0.3';
import { motion } from 'motion/react';

interface DeliveryDashboardProps {
  user: any;
  onLogout: () => void;
}

const menuItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'active', label: 'Active Deliveries', icon: Truck },
  { id: 'history', label: 'History', icon: History },
  { id: 'profile', label: 'Profile', icon: User }
];

export function DeliveryDashboard({ user, onLogout }: DeliveryDashboardProps) {
  const [currentPage, setCurrentPage] = useState('home');
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [deliveriesData, ordersData] = await Promise.all([
        mockAPI.deliveries.getByAgentId(user.id),
        mockAPI.orders.getAll()
      ]);
      setDeliveries(deliveriesData);
      setOrders(ordersData);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load data');
    }
  };

  const handleMarkDelivered = async (deliveryId: string) => {
    await mockAPI.deliveries.update(deliveryId, { status: 'delivered' });
    toast.success('Delivery marked as completed!');
    loadData();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'in_transit':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const activeDeliveries = deliveries.filter(d => d.status !== 'delivered');
  const completedDeliveries = deliveries.filter(d => d.status === 'delivered');

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardTitle className="text-sm text-gray-600">Active Deliveries</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-gray-900">{activeDeliveries.length}</p>
                </CardContent>
              </Card>
              <Card className="border-l-4 border-l-green-500">
                <CardHeader>
                  <CardTitle className="text-sm text-gray-600">Completed Today</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-gray-900">{completedDeliveries.length}</p>
                </CardContent>
              </Card>
              <Card className="border-l-4 border-l-orange-500">
                <CardHeader>
                  <CardTitle className="text-sm text-gray-600">Total Completed</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-gray-900">{completedDeliveries.length}</p>
                </CardContent>
              </Card>
            </div>

            {/* Active Deliveries Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="text-gray-900">Today's Deliveries</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeDeliveries.slice(0, 3).map((delivery) => {
                    const order = orders.find(o => o.id === delivery.order_id);
                    if (!order) return null;
                    return (
                      <motion.div
                        key={delivery.id}
                        whileHover={{ scale: 1.01 }}
                        className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-gray-900 mb-2">{order.item}</h3>
                            <div className="flex flex-col gap-2 text-sm text-gray-600">
                              <div className="flex items-center gap-2">
                                <User className="w-4 h-4" />
                                {order.customer_name}
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4" />
                                {order.customer_phone}
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                {order.delivery_address}
                              </div>
                            </div>
                          </div>
                          <Badge className={getStatusColor(delivery.status) + ' border'}>
                            {delivery.status}
                          </Badge>
                        </div>
                        <Button
                          onClick={() => handleMarkDelivered(delivery.id)}
                          className="w-full bg-green-600 hover:bg-green-700 text-white"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Mark as Delivered
                        </Button>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'active':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Active Deliveries</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeDeliveries.map((delivery) => {
                  const order = orders.find(o => o.id === delivery.order_id);
                  if (!order) return null;
                  return (
                    <div
                      key={delivery.id}
                      className="bg-white border border-gray-200 rounded-2xl p-6"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <Package className="w-5 h-5 text-gray-600" />
                            <h3 className="text-gray-900">{order.item}</h3>
                          </div>
                          <div className="space-y-3 mb-4">
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                              <User className="w-5 h-5 text-gray-600 mt-0.5" />
                              <div>
                                <p className="text-sm text-gray-600">Customer</p>
                                <p className="text-gray-900">{order.customer_name}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                              <Phone className="w-5 h-5 text-gray-600 mt-0.5" />
                              <div>
                                <p className="text-sm text-gray-600">Contact</p>
                                <p className="text-gray-900">{order.customer_phone}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                              <MapPin className="w-5 h-5 text-gray-600 mt-0.5" />
                              <div>
                                <p className="text-sm text-gray-600">Delivery Address</p>
                                <p className="text-gray-900">{order.delivery_address}</p>
                              </div>
                            </div>
                          </div>
                          <Badge className={getStatusColor(delivery.status) + ' border'}>
                            {delivery.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Button
                          variant="outline"
                          className="flex-1 border-[#0047FF] text-[#0047FF] hover:bg-[#0047FF] hover:text-white"
                        >
                          <Phone className="w-4 h-4 mr-2" />
                          Call Customer
                        </Button>
                        <Button
                          onClick={() => handleMarkDelivered(delivery.id)}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Mark Delivered
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        );

      case 'history':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Delivery History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {completedDeliveries.map((delivery) => {
                  const order = orders.find(o => o.id === delivery.order_id);
                  if (!order) return null;
                  return (
                    <div
                      key={delivery.id}
                      className="bg-white border border-gray-200 rounded-xl p-4"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="text-gray-900 mb-1">{order.item}</h4>
                          <p className="text-sm text-gray-600 mb-2">{order.customer_name}</p>
                          <p className="text-xs text-gray-500">
                            Delivered: {new Date(delivery.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge className="bg-green-100 text-green-700 border border-green-200">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Delivered
                        </Badge>
                      </div>
                    </div>
                  );
                })}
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
                    <p className="text-gray-900">Verified Delivery Agent</p>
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
                    <p className="text-sm text-gray-600">Total Deliveries</p>
                    <p className="text-gray-900">{completedDeliveries.length}</p>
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
        userRole="delivery agent" 
        userData={user}
        orders={orders}
      />
    </>
  );
}
