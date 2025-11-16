import { useState, useEffect } from 'react';
import { DashboardLayout } from './DashboardLayout';
import { ChatBot } from './ChatBot';
import { PaymentModal } from './PaymentModal';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Home, Package, Wrench, CreditCard, User, ShoppingBag, Truck, Clock, CheckCircle, CalendarIcon, Star, Heart } from 'lucide-react';
import { mockAPI, Order, Service, Payment, Product } from '../lib/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { motion } from 'motion/react';

interface CustomerDashboardProps {
  user: any;
  onLogout: () => void;
}

const menuItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'shop', label: 'Shop', icon: ShoppingBag },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'services', label: 'Service Requests', icon: Wrench },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'profile', label: 'Profile', icon: User }
];

export function CustomerDashboard({ user, onLogout }: CustomerDashboardProps) {
  const [currentPage, setCurrentPage] = useState('home');
  const [orders, setOrders] = useState<Order[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [paymentModal, setPaymentModal] = useState<{ isOpen: boolean; order?: Order; product?: Product }>({ isOpen: false });
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Service request form
  const [serviceForm, setServiceForm] = useState({
    appliance: '',
    issue: '',
    date: new Date(Date.now() + 86400000) // Tomorrow
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [ordersData, servicesData, paymentsData, productsData] = await Promise.all([
        mockAPI.orders.getByUserId(user.id),
        mockAPI.services.getByUserId(user.id),
        mockAPI.payments.getByUserId(user.id),
        mockAPI.products.getAll()
      ]);
      console.log('Loaded data:', { ordersData, servicesData, paymentsData, productsData });
      setOrders(ordersData);
      setServices(servicesData);
      setPayments(paymentsData);
      setProducts(productsData);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load data');
    }
  };

  const handleServiceRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    const newService = await mockAPI.services.create({
      user_id: user.id,
      appliance: serviceForm.appliance,
      issue: serviceForm.issue,
      status: 'pending',
      customer_name: user.name,
      customer_phone: user.phone,
      address: '123 Main St, Bangalore, KA 560001',
      created_at: '',
      id: ''
    });
    setServices([newService, ...services]);
    setServiceForm({ appliance: '', issue: '', date: new Date(Date.now() + 86400000) });
    toast.success('Service request submitted successfully!');
  };

  const handleBuyProduct = (product: Product) => {
    setPaymentModal({ isOpen: true, product });
  };

  const handlePaymentSuccess = async () => {
    if (paymentModal.product) {
      // Create an order for the purchased product
      const newOrder = await mockAPI.orders.create({
        user_id: user.id,
        product_name: paymentModal.product.name,
        price: paymentModal.product.price,
        status: 'ordered',
        customer_name: user.name,
        delivery_address: '123 Main St, Bangalore, KA 560001',
        created_at: '',
        id: ''
      });
      setOrders([newOrder, ...orders]);
      toast.success('Order placed successfully!');
      loadData();
    } else if (paymentModal.order) {
      loadData();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
      case 'completed':
      case 'success':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'shipped':
      case 'accepted':
      case 'in_transit':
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

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="border-none bg-gradient-to-br from-blue-500 to-[#0047FF] text-white shadow-lg">
                <CardHeader>
                  <CardTitle className="text-sm text-blue-100">Total Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-white">{orders.length}</p>
                </CardContent>
              </Card>
              <Card className="border-none bg-gradient-to-br from-pink-500 to-pink-600 text-white shadow-lg">
                <CardHeader>
                  <CardTitle className="text-sm text-pink-100">Active Services</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-white">
                    {services.filter(s => s.status !== 'completed').length}
                  </p>
                </CardContent>
              </Card>
              <Card className="border-none bg-gradient-to-br from-gray-600 to-gray-700 text-white shadow-lg">
                <CardHeader>
                  <CardTitle className="text-sm text-gray-200">Total Spent</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-white">
                    ₹{payments.filter(p => p.status === 'success').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                  </p>
                </CardContent>
              </Card>
              <Card className="border-none bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-lg">
                <CardHeader>
                  <CardTitle className="text-sm text-purple-100">Pending Payments</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl text-white">
                    {orders.filter(o => !payments.find(p => p.order_id === o.id && p.status === 'success')).length}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Recommended Appliances */}
            <Card className="border-none bg-white/80 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-gray-900">Recommended Appliances</CardTitle>
                  <Button 
                    onClick={() => setCurrentPage('shop')}
                    variant="outline" 
                    className="border-[#0047FF] text-[#0047FF] hover:bg-blue-50"
                  >
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  {products.slice(0, 3).map((product, idx) => (
                    <motion.div
                      key={product.id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-gradient-to-br from-blue-50 via-white to-pink-50 p-6 rounded-2xl border border-gray-200 cursor-pointer shadow-md hover:shadow-xl transition-shadow"
                      onClick={() => setCurrentPage('shop')}
                    >
                      <div className="mb-4 overflow-hidden rounded-xl">
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-40 object-cover"
                        />
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-gray-700">{product.rating}</span>
                      </div>
                      <h3 className="text-gray-900 mb-2 line-clamp-1">{product.name}</h3>
                      <p className="text-2xl text-[#0047FF] mb-4">₹{product.price.toLocaleString()}</p>
                      <div className="grid grid-cols-2 gap-2">
                        <Button 
                          variant="outline"
                          className="border-[#0047FF] text-[#0047FF] hover:bg-blue-50"
                          onClick={(e) => {
                            e.stopPropagation();
                            toast.success('Added to cart!');
                          }}
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </Button>
                        <Button 
                          className="bg-gradient-to-r from-[#0047FF] to-pink-500 hover:from-[#0039CC] hover:to-pink-600 text-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBuyProduct(product);
                          }}
                        >
                          Buy Now
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'shop':
        const categories = ['all', 'Refrigerator', 'Washing Machine', 'Microwave', 'Air Conditioner', 'Water Purifier', 'Air Purifier', 'Dishwasher', 'Television'];
        const filteredProducts = selectedCategory === 'all' 
          ? products 
          : products.filter(p => p.category === selectedCategory);

        return (
          <div className="space-y-6">
            {/* Category Filter */}
            <Card className="border-none bg-gradient-to-br from-pink-50 via-white to-blue-50">
              <CardContent className="pt-6">
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      variant={selectedCategory === category ? "default" : "outline"}
                      className={selectedCategory === category 
                        ? "bg-[#0047FF] hover:bg-[#0039CC] text-white" 
                        : "border-gray-300 text-gray-700 hover:bg-gray-50"}
                    >
                      {category === 'all' ? 'All Products' : category}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Products Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <ShoppingBag className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600">No products found in this category</p>
                </div>
              ) : (
                filteredProducts.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="overflow-hidden border-none bg-white shadow-lg hover:shadow-xl transition-all duration-300 group">
                      <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-white">
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {product.originalPrice && (
                          <div className="absolute top-4 right-4 bg-pink-500 text-white px-3 py-1 rounded-full">
                            Save ₹{(product.originalPrice - product.price).toLocaleString()}
                          </div>
                        )}
                        <button className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
                          <Heart className="w-5 h-5 text-gray-700" />
                        </button>
                      </div>
                      
                      <CardContent className="p-6 bg-gradient-to-br from-blue-50/30 via-white to-pink-50/30">
                        <div className="mb-3">
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                            {product.brand}
                          </span>
                        </div>
                        
                        <h3 className="text-gray-900 mb-2 line-clamp-2 min-h-[3rem]">
                          {product.name}
                        </h3>
                        
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm text-gray-900">{product.rating}</span>
                          </div>
                          <span className="text-xs text-gray-500">({product.reviews} reviews)</span>
                        </div>

                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                          {product.description}
                        </p>

                        <div className="flex flex-wrap gap-1 mb-4">
                          {product.features.slice(0, 3).map((feature, i) => (
                            <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                              {feature}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-end justify-between mb-4">
                          <div>
                            <p className="text-2xl text-[#0047FF]">
                              ₹{product.price.toLocaleString()}
                            </p>
                            {product.originalPrice && (
                              <p className="text-sm text-gray-500 line-through">
                                ₹{product.originalPrice.toLocaleString()}
                              </p>
                            )}
                          </div>
                          {product.inStock ? (
                            <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                              In Stock
                            </span>
                          ) : (
                            <span className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded">
                              Out of Stock
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <Button 
                            variant="outline"
                            className="border-[#0047FF] text-[#0047FF] hover:bg-blue-50"
                            disabled={!product.inStock}
                          >
                            <ShoppingBag className="w-4 h-4 mr-2" />
                            Add to Cart
                          </Button>
                          <Button 
                            className="bg-gradient-to-r from-[#0047FF] to-pink-500 hover:from-[#0039CC] hover:to-pink-600 text-white"
                            disabled={!product.inStock}
                            onClick={() => handleBuyProduct(product)}
                          >
                            Buy Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        );

      case 'orders':
        return (
          <Card className="border-none bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader>
              <CardTitle className="text-gray-900">My Orders</CardTitle>
            </CardHeader>
            <CardContent>
              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600">No orders yet</p>
                  <p className="text-sm text-gray-500 mt-2">Browse recommended appliances to place your first order</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-gray-900">{order.item}</h3>
                          <Badge className={getStatusColor(order.status) + ' border'}>
                            {order.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">Order ID: {order.id}</p>
                        <p className="text-sm text-gray-600">
                          Placed: {new Date(order.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <p className="text-2xl text-gray-900">₹{order.price.toLocaleString()}</p>
                    </div>
                    {!payments.find(p => p.order_id === order.id && p.status === 'success') && (
                      <Button
                        onClick={() => setPaymentModal({ isOpen: true, order })}
                        className="bg-[#0047FF] hover:bg-[#0039CC] text-white"
                      >
                        <CreditCard className="w-4 h-4 mr-2" />
                        Pay Now
                      </Button>
                    )}
                  </div>
                ))}
                </div>
              )}
            </CardContent>
          </Card>
        );

      case 'services':
        return (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Service Request Form */}
            <Card className="border-none bg-white/80 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-900">Request Service</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleServiceRequest} className="space-y-4">
                  <div>
                    <Label htmlFor="appliance" className="text-gray-900">Appliance Type</Label>
                    <Select
                      value={serviceForm.appliance}
                      onValueChange={(v) => setServiceForm({ ...serviceForm, appliance: v })}
                    >
                      <SelectTrigger className="mt-1 border-gray-300">
                        <SelectValue placeholder="Select appliance" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Refrigerator">Refrigerator</SelectItem>
                        <SelectItem value="Washing Machine">Washing Machine</SelectItem>
                        <SelectItem value="Microwave">Microwave</SelectItem>
                        <SelectItem value="Air Conditioner">Air Conditioner</SelectItem>
                        <SelectItem value="Water Purifier">Water Purifier</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="issue" className="text-gray-900">Issue Description</Label>
                    <Textarea
                      id="issue"
                      value={serviceForm.issue}
                      onChange={(e) => setServiceForm({ ...serviceForm, issue: e.target.value })}
                      placeholder="Describe the problem..."
                      className="mt-1 border-gray-300"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="date" className="text-gray-900">Preferred Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={serviceForm.date instanceof Date && !isNaN(serviceForm.date.getTime()) ? serviceForm.date.toISOString().split('T')[0] : ''}
                      onChange={(e) => setServiceForm({ ...serviceForm, date: new Date(e.target.value) })}
                      className="mt-1 border-gray-300"
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-[#0047FF] hover:bg-[#0039CC] text-white">
                    Submit Request
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Service History */}
            <Card className="border-none bg-white/80 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <CardTitle className="text-gray-900">Service History</CardTitle>
              </CardHeader>
              <CardContent>
                {services.length === 0 ? (
                  <div className="text-center py-12">
                    <Wrench className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600">No service requests yet</p>
                    <p className="text-sm text-gray-500 mt-2">Submit a service request using the form</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {services.map((service) => (
                    <div
                      key={service.id}
                      className="bg-white border border-gray-200 rounded-xl p-4"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-gray-900">{service.appliance}</h4>
                          <p className="text-sm text-gray-600 mt-1">{service.issue}</p>
                        </div>
                        <Badge className={getStatusColor(service.status) + ' border'}>
                          {service.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-500">
                        Requested: {new Date(service.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );

      case 'payments':
        return (
          <Card className="border-none bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader>
              <CardTitle className="text-gray-900">Payment History</CardTitle>
            </CardHeader>
            <CardContent>
              {payments.length === 0 ? (
                <div className="text-center py-12">
                  <CreditCard className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-600">No payment history</p>
                  <p className="text-sm text-gray-500 mt-2">Your payment history will appear here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {payments.map((payment) => {
                  const order = orders.find(o => o.id === payment.order_id);
                  return (
                    <div
                      key={payment.id}
                      className="bg-white border border-gray-200 rounded-2xl p-6"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-gray-900 mb-2">{order?.item}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>Gateway: {payment.gateway}</span>
                            <span>TXN: {payment.txn_id}</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-2">
                            {new Date(payment.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl text-gray-900 mb-2">₹{payment.amount.toLocaleString()}</p>
                          <Badge className={getStatusColor(payment.status) + ' border'}>
                            {payment.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  );
                })}
                </div>
              )}
            </CardContent>
          </Card>
        );

      case 'profile':
        return (
          <Card className="border-none bg-white/80 backdrop-blur-sm shadow-lg">
            <CardHeader>
              <CardTitle className="text-gray-900">Profile Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4 max-w-md">
                <div>
                  <Label htmlFor="name" className="text-gray-900">Full Name</Label>
                  <Input id="name" defaultValue={user.name} className="mt-1 border-gray-300" />
                </div>
                <div>
                  <Label htmlFor="email" className="text-gray-900">Email</Label>
                  <Input id="email" type="email" defaultValue={user.email} className="mt-1 border-gray-300" />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-gray-900">Phone</Label>
                  <Input id="phone" defaultValue={user.phone} className="mt-1 border-gray-300" />
                </div>
                <Button className="bg-[#0047FF] hover:bg-[#0039CC] text-white">
                  Update Profile
                </Button>
              </form>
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
        userRole="customer" 
        userData={user}
        products={products}
        orders={orders}
        services={services}
      />
      
      {(paymentModal.isOpen && (paymentModal.order || paymentModal.product)) && (
        <PaymentModal
          isOpen={paymentModal.isOpen}
          onClose={() => setPaymentModal({ isOpen: false })}
          amount={paymentModal.product?.price || paymentModal.order?.price || 0}
          orderId={paymentModal.order?.id || `PROD-${Date.now()}`}
          userId={user.id}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </>
  );
}
