import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { User, Wrench, Truck, Shield, ArrowLeft, Loader2, Zap } from 'lucide-react';
import { authService } from '../lib/authService';
import { toast } from 'sonner@2.0.3';

interface AuthPageProps {
  onBack: () => void;
  onLogin: (user: any) => void;
  isSignUp?: boolean;
}

export function AuthPage({ onBack, onLogin, isSignUp = false }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(isSignUp ? 'signup' : 'login');
  const [selectedRole, setSelectedRole] = useState<'customer' | 'technician' | 'delivery' | 'admin'>('customer');
  const [isLoading, setIsLoading] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  // Clear form when switching between login and signup
  useEffect(() => {
    setName('');
    setEmail('');
    setPhone('');
    setPassword('');
  }, [mode]);

  const roles = [
    { value: 'customer', label: 'Customer', icon: User, color: 'bg-blue-500' },
    { value: 'technician', label: 'Technician', icon: Wrench, color: 'bg-purple-500' },
    { value: 'delivery', label: 'Delivery Agent', icon: Truck, color: 'bg-green-500' },
    { value: 'admin', label: 'Admin', icon: Shield, color: 'bg-orange-500' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (mode === 'login') {
        const result = await authService.login(email, password, selectedRole);
        if (result.success && result.user) {
          toast.success('Login successful!');
          authService.setCurrentUser(result.user);
          onLogin(result.user);
        } else {
          toast.error(result.error || 'Invalid credentials');
        }
      } else {
        const result = await authService.signup(
          name,
          email,
          phone,
          password,
          selectedRole
        );
        if (result.success && result.user) {
          toast.success('Account created successfully!');
          authService.setCurrentUser(result.user);
          onLogin(result.user);
        } else {
          toast.error(result.error || 'Signup failed. Please try again.');
        }
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0047FF]/5 via-white to-[#0039CC]/5 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-700 hover:text-[#0047FF] mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>

        {/* Auth Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="bg-gradient-to-r from-[#0047FF] to-[#0039CC] text-white w-12 h-12 rounded-xl flex items-center justify-center">
              <Zap className="w-7 h-7" />
            </div>
            <span className="text-3xl text-gray-900">TECHZO</span>
          </div>

          {/* Mode Toggle */}
          <Tabs value={mode} onValueChange={(v) => setMode(v as 'login' | 'signup')} className="mb-6">
            <TabsList className="grid w-full grid-cols-2 bg-gray-100">
              <TabsTrigger value="login" className="data-[state=active]:bg-[#0047FF] data-[state=active]:text-white">
                Login
              </TabsTrigger>
              <TabsTrigger value="signup" className="data-[state=active]:bg-[#0047FF] data-[state=active]:text-white">
                Sign Up
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Role Selection */}
          <div className="mb-6">
            <Label className="text-gray-900 mb-3 block">Select Your Role</Label>
            <div className="grid grid-cols-2 gap-3">
              {roles.map((role) => (
                <button
                  key={role.value}
                  onClick={() => setSelectedRole(role.value as any)}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    selectedRole === role.value
                      ? 'border-[#0047FF] bg-[#0047FF]/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className={`${role.color} w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2`}>
                    <role.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm text-gray-900">{role.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <Label htmlFor="name" className="text-gray-900">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                  autoComplete="name"
                  className="mt-1 border-gray-300 focus:border-[#0047FF] focus:ring-[#0047FF]"
                />
              </div>
            )}

            <div>
              <Label htmlFor="email" className="text-gray-900">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                autoComplete="email"
                className="mt-1 border-gray-300 focus:border-[#0047FF] focus:ring-[#0047FF]"
              />
            </div>

            {mode === 'signup' && (
              <div>
                <Label htmlFor="phone" className="text-gray-900">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1234567890"
                  required
                  autoComplete="tel"
                  className="mt-1 border-gray-300 focus:border-[#0047FF] focus:ring-[#0047FF]"
                />
              </div>
            )}

            <div>
              <Label htmlFor="password" className="text-gray-900">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                className="mt-1 border-gray-300 focus:border-[#0047FF] focus:ring-[#0047FF]"
              />
            </div>

            {mode === 'login' && (
              <div className="text-right">
                <button type="button" className="text-sm text-[#0047FF] hover:underline">
                  Forgot Password?
                </button>
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#0047FF] to-[#0039CC] hover:from-[#0039CC] hover:to-[#0047FF] text-white py-6 rounded-full"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                mode === 'login' ? 'Sign In' : 'Create Account'
              )}
            </Button>
          </form>

          {/* Info Message */}
          <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
            <p className="text-xs text-gray-700 text-center">
              {mode === 'login' 
                ? 'Enter your credentials to access your account' 
                : 'Create a new account to get started with TECHZO'}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
