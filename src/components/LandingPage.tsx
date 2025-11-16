import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ShoppingCart, Truck, Wrench, BarChart3, Shield, Clock, Star, Zap } from 'lucide-react';

interface LandingPageProps {
  onSignIn: () => void;
  onSignUp: () => void;
}

export function LandingPage({ onSignIn, onSignUp }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#F8F9FB]">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-[#0047FF] to-[#0039CC] text-white w-10 h-10 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <span className="text-2xl text-gray-900">TECHZO</span>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={onSignIn}
              className="text-gray-700 hover:text-[#0047FF] hover:bg-[#0047FF]/10"
            >
              Sign In
            </Button>
            <Button
              onClick={onSignUp}
              className="bg-[#0047FF] hover:bg-[#0039CC] text-white rounded-full px-6"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-6xl text-gray-900 mb-6">
            Smart Appliance Management
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            From Purchase to Service — All in One Platform
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button
              onClick={onSignUp}
              className="bg-[#0047FF] hover:bg-[#0039CC] text-white px-8 py-6 rounded-full text-lg"
            >
              Get Started Free
            </Button>
            <Button
              onClick={onSignIn}
              variant="outline"
              className="border-[#0047FF] text-[#0047FF] hover:bg-[#0047FF] hover:text-white px-8 py-6 rounded-full text-lg"
            >
              Sign In
            </Button>
          </div>
        </motion.div>

        {/* Hero Image/Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 relative"
        >
          <div className="bg-gradient-to-br from-[#0047FF]/10 to-[#0039CC]/5 rounded-3xl p-12 border border-[#0047FF]/20">
            <div className="grid grid-cols-4 gap-6">
              {[
                { icon: ShoppingCart, label: 'Purchase', color: 'bg-blue-500' },
                { icon: Truck, label: 'Delivery', color: 'bg-green-500' },
                { icon: Wrench, label: 'Service', color: 'bg-purple-500' },
                { icon: BarChart3, label: 'Analytics', color: 'bg-orange-500' }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg text-center"
                >
                  <div className={`${item.color} w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-gray-900">{item.label}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl text-center text-gray-900 mb-12">
          Everything You Need in One Place
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              title: 'Secure & Reliable',
              description: 'End-to-end encryption and verified technicians for your peace of mind'
            },
            {
              icon: Clock,
              title: 'Real-time Tracking',
              description: 'Track your orders, deliveries, and service requests in real-time'
            },
            {
              icon: Star,
              title: 'Premium Support',
              description: '24/7 AI-powered support and expert assistance whenever you need'
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:border-[#0047FF]/50 transition-all"
            >
              <div className="bg-gradient-to-br from-[#0047FF] to-[#0039CC] w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-[#0047FF] to-[#0039CC] rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied customers managing their appliances with TECHZO
          </p>
          <Button
            onClick={onSignUp}
            className="bg-white text-[#0047FF] hover:bg-gray-100 px-8 py-6 rounded-full text-lg"
          >
            Create Your Account
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-[#0047FF] to-[#0039CC] w-10 h-10 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <span className="text-2xl">TECHZO</span>
            </div>
            <div className="flex gap-8">
              <a href="#about" className="text-gray-400 hover:text-white transition-colors">About</a>
              <a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a>
              <a href="#faq" className="text-gray-400 hover:text-white transition-colors">FAQ</a>
              <a href="#privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>© 2025 TECHZO. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
