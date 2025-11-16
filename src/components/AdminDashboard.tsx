import { useState, useEffect } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { ChatBot } from './ChatBot';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Home, Users, Wrench, Package, CreditCard, BarChart3, Settings, CheckCircle, XCircle, Search } from 'lucide-react';
import { mockAPI, User, Technician, Order, Payment } from '../lib/mockData';
import { toast } from 'sonner@2.0.3';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface AdminDashboardProps {
  user: any;
  onLogout: () => void;
}

const menuItems = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'technicians', label: 'Technicians', icon: Wrench },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings }
];

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [currentPage, setCurrentPage] = useState('overview');
  const [stats, setStats] = useState<any>({});
  const [users, setUsers] = useState<User[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsData, usersData, techniciansData, ordersData, paymentsData] = await Promise.all([
        mockAPI.admin.getStats(),
        mockAPI.admin.getUsers(),
        mockAPI.technicians.getAll(),
        mockAPI.orders.getAll(),
        mockAPI.payments.getAll()
      ]);
      setStats(statsData);
      setUsers(usersData);
      setTechnicians(techniciansData);
      setOrders(ordersData);
      setPayments(paymentsData);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load data');
    }
  };

  const handleApproveTechnician = async (techId: string) => {
    await mockAPI.technicians.update(techId, { verified: true });
    toast.success('Technician approved successfully!');
    loadData();
  };

  const handleRejectTechnician = async (techId: string) => {
    toast.error('Technician rejected');
    loadData();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
      case 'completed':
      case 'success':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'shipped':
      case 'accepted':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'ordered':
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'failed':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  // Analytics data
  const revenueData = [
    { month: 'Jan', revenue: 85000 },
    { month: 'Feb', revenue: 95000 },
    { month: 'Mar', revenue: 120000 },
    { month: 'Apr', revenue: 110000 },
    { month: 'May', revenue: 145000 },
    { month: 'Jun', revenue: 160000 }
  ];

  const ordersData = [
    { month: 'Jan', orders: 15 },
    { month: 'Feb', orders: 18 },
    { month: 'Mar', orders: 25 },
    { month: 'Apr', orders: 22 },
    { month: 'May', orders: 30 },
    { month: 'Jun', orders: 35 }
  ];

  const renderContent = () => {
    switch (currentPage) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardTitle className="text-sm text-gray-600">Total Users</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-gray-900">{stats.totalUsers || 0}</p>
                  <p className="text-xs text-gray-500 mt-1">All platform users</p>
                </CardContent>
              </Card>
              <Card className="border-l-4 border-l-purple-500">
                <CardHeader>
                  <CardTitle className="text-sm text-gray-600">Active Jobs</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-gray-900">{stats.activeJobs || 0}</p>
                  <p className="text-xs text-gray-500 mt-1">Ongoing services</p>
                </CardContent>
              </Card>
              <Card className="border-l-4 border-l-green-500">
                <CardHeader>
                  <CardTitle className="text-sm text-gray-600">Total Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-gray-900">₹{(stats.revenue || 0).toLocaleString()}</p>
                  <p className="text-xs text-gray-500 mt-1">All time</p>
                </CardContent>
              </Card>
              <Card className="border-l-4 border-l-orange-500">
                <CardHeader>
                  <CardTitle className="text-sm text-gray-600">Pending Verifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-gray-900">{stats.pendingVerifications || 0}</p>
                  <p className="text-xs text-gray-500 mt-1">Technician approvals</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-gray-900">Recent Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {orders.slice(0, 5).map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div>
                          <p className="text-sm text-gray-900">{order.item}</p>
                          <p className="text-xs text-gray-500">{order.id}</p>
                        </div>
                        <Badge className={getStatusColor(order.status) + ' border text-xs'}>
                          {order.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-gray-900">Pending Approvals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {technicians.filter(t => !t.verified).map((tech) => (
                      <div key={tech.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div>
                          <p className="text-sm text-gray-900">{tech.name}</p>
                          <p className="text-xs text-gray-500">{tech.phone}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleApproveTechnician(tech.id)}
                            className="bg-green-600 hover:bg-green-700 text-white h-8"
                          >
                            <CheckCircle className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleRejectTechnician(tech.id)}
                            className="border-red-200 text-red-600 hover:bg-red-50 h-8"
                          >
                            <XCircle className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 'users':
        return (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-gray-900">User Management</CardTitle>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 border-gray-300"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-gray-900">Name</TableHead>
                    <TableHead className="text-gray-900">Email</TableHead>
                    <TableHead className="text-gray-900">Phone</TableHead>
                    <TableHead className="text-gray-900">Role</TableHead>
                    <TableHead className="text-gray-900">Status</TableHead>
                    <TableHead className="text-gray-900">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users
                    .filter(u => 
                      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      u.email.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="text-gray-900">{user.name}</TableCell>
                        <TableCell className="text-gray-600">{user.email}</TableCell>
                        <TableCell className="text-gray-600">{user.phone}</TableCell>
                        <TableCell>
                          <Badge className="bg-blue-100 text-blue-700 border border-blue-200 capitalize">
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={user.verified_status ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-yellow-100 text-yellow-700 border border-yellow-200'}>
                            {user.verified_status ? 'Active' : 'Pending'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline" className="border-gray-300 text-gray-700">
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        );

      case 'technicians':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Technician Management</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-gray-900">Name</TableHead>
                    <TableHead className="text-gray-900">Phone</TableHead>
                    <TableHead className="text-gray-900">Earnings</TableHead>
                    <TableHead className="text-gray-900">Rating</TableHead>
                    <TableHead className="text-gray-900">Status</TableHead>
                    <TableHead className="text-gray-900">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {technicians.map((tech) => (
                    <TableRow key={tech.id}>
                      <TableCell className="text-gray-900">{tech.name}</TableCell>
                      <TableCell className="text-gray-600">{tech.phone}</TableCell>
                      <TableCell className="text-gray-900">₹{tech.earnings.toLocaleString()}</TableCell>
                      <TableCell className="text-gray-900">⭐ {tech.rating || 'N/A'}</TableCell>
                      <TableCell>
                        <Badge className={tech.verified ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-yellow-100 text-yellow-700 border border-yellow-200'}>
                          {tech.verified ? 'Verified' : 'Pending'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {!tech.verified ? (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleApproveTechnician(tech.id)}
                              className="bg-green-600 hover:bg-green-700 text-white"
                            >
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleRejectTechnician(tech.id)}
                              className="border-red-200 text-red-600 hover:bg-red-50"
                            >
                              Reject
                            </Button>
                          </div>
                        ) : (
                          <Button size="sm" variant="outline" className="border-gray-300 text-gray-700">
                            View
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        );

      case 'orders':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Order Management</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-gray-900">Order ID</TableHead>
                    <TableHead className="text-gray-900">Item</TableHead>
                    <TableHead className="text-gray-900">Customer</TableHead>
                    <TableHead className="text-gray-900">Amount</TableHead>
                    <TableHead className="text-gray-900">Status</TableHead>
                    <TableHead className="text-gray-900">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="text-gray-900">{order.id}</TableCell>
                      <TableCell className="text-gray-900">{order.item}</TableCell>
                      <TableCell className="text-gray-600">{order.customer_name}</TableCell>
                      <TableCell className="text-gray-900">₹{order.price.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(order.status) + ' border'}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {new Date(order.created_at).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        );

      case 'payments':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Payment Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-gray-900">Payment ID</TableHead>
                    <TableHead className="text-gray-900">Order ID</TableHead>
                    <TableHead className="text-gray-900">Gateway</TableHead>
                    <TableHead className="text-gray-900">Amount</TableHead>
                    <TableHead className="text-gray-900">Status</TableHead>
                    <TableHead className="text-gray-900">Date</TableHead>
                    <TableHead className="text-gray-900">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="text-gray-900">{payment.id}</TableCell>
                      <TableCell className="text-gray-600">{payment.order_id}</TableCell>
                      <TableCell className="text-gray-900">{payment.gateway}</TableCell>
                      <TableCell className="text-gray-900">₹{payment.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(payment.status) + ' border'}>
                          {payment.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {new Date(payment.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        {payment.status === 'success' && (
                          <Button size="sm" variant="outline" className="border-red-200 text-red-600 hover:bg-red-50">
                            Refund
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-gray-900">Revenue Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'white', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                      labelStyle={{ color: '#1F2937' }}
                    />
                    <Bar dataKey="revenue" fill="#0047FF" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-gray-900">Orders Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={ordersData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="month" stroke="#6B7280" />
                    <YAxis stroke="#6B7280" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'white', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                      labelStyle={{ color: '#1F2937' }}
                    />
                    <Line type="monotone" dataKey="orders" stroke="#10B981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        );

      case 'settings':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">System Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6 max-w-2xl">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                  <h3 className="text-gray-900 mb-2">Platform Configuration</h3>
                  <p className="text-sm text-gray-600">Manage global settings and configurations for the TECHZO platform</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-900 mb-1">Platform Name</p>
                    <Input defaultValue="TECHZO" className="border-gray-300" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-900 mb-1">Support Email</p>
                    <Input defaultValue="support@techzo.com" className="border-gray-300" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-900 mb-1">Support Phone</p>
                    <Input defaultValue="+1-800-TECHZO" className="border-gray-300" />
                  </div>
                  <Button className="bg-[#0047FF] hover:bg-[#0039CC] text-white">
                    Save Changes
                  </Button>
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
        userRole="admin" 
        userData={user}
        technicians={technicians}
        orders={orders}
      />
    </>
  );
}
