import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { mockAPI } from '../lib/mockData';
import { toast } from 'sonner@2.0.3';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  orderId: string;
  userId: string;
  onSuccess?: () => void;
}

const paymentGateways = [
  { id: 'razorpay', name: 'Razorpay', logo: '💳', color: 'bg-blue-500' },
  { id: 'phonepe', name: 'PhonePe', logo: '📱', color: 'bg-purple-500' },
  { id: 'gpay', name: 'Google Pay', logo: 'G', color: 'bg-green-500' },
  { id: 'paytm', name: 'Paytm', logo: '💰', color: 'bg-cyan-500' },
  { id: 'paypal', name: 'PayPal', logo: 'P', color: 'bg-blue-600' }
];

export function PaymentModal({ isOpen, onClose, amount, orderId, userId, onSuccess }: PaymentModalProps) {
  const [selectedGateway, setSelectedGateway] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');

  const handlePayment = async () => {
    if (!selectedGateway) {
      toast.error('Please select a payment method');
      return;
    }

    setIsProcessing(true);
    setPaymentStatus('processing');

    try {
      const result = await mockAPI.payments.create({
        order_id: orderId,
        user_id: userId,
        gateway: selectedGateway,
        amount: amount,
        txn_id: '',
        status: 'pending',
        created_at: ''
      });

      if (result.status === 'success') {
        setPaymentStatus('success');
        toast.success('Payment successful!');
        setTimeout(() => {
          onSuccess?.();
          handleClose();
        }, 2000);
      } else {
        setPaymentStatus('failed');
        toast.error('Payment failed. Please try again.');
      }
    } catch (error) {
      setPaymentStatus('failed');
      toast.error('Payment processing error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    setSelectedGateway('');
    setPaymentStatus('idle');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
            >
              {paymentStatus === 'idle' || paymentStatus === 'processing' ? (
                <>
                  {/* Header */}
                  <div className="bg-gradient-to-r from-[#0047FF] to-[#0039CC] text-white p-6 flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl">Complete Payment</h2>
                      <p className="text-sm opacity-90 mt-1">Choose your payment method</p>
                    </div>
                    <button
                      onClick={handleClose}
                      className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Amount */}
                  <div className="p-6 bg-gray-50 border-b border-gray-200">
                    <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                    <p className="text-3xl text-gray-900">₹{amount.toLocaleString()}</p>
                    <p className="text-xs text-gray-500 mt-1">Order ID: {orderId}</p>
                  </div>

                  {/* Payment Methods */}
                  <div className="p-6">
                    <p className="text-sm text-gray-900 mb-4">Select Payment Gateway</p>
                    <div className="space-y-3">
                      {paymentGateways.map((gateway) => (
                        <button
                          key={gateway.id}
                          onClick={() => setSelectedGateway(gateway.id)}
                          disabled={isProcessing}
                          className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                            selectedGateway === gateway.id
                              ? 'border-[#0047FF] bg-[#0047FF]/5'
                              : 'border-gray-200 hover:border-gray-300'
                          } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          <div className={`${gateway.color} w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl`}>
                            {gateway.logo}
                          </div>
                          <span className="text-gray-900">{gateway.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="p-6 bg-gray-50 border-t border-gray-200">
                    <Button
                      onClick={handlePayment}
                      disabled={!selectedGateway || isProcessing}
                      className="w-full bg-gradient-to-r from-[#0047FF] to-[#0039CC] hover:from-[#0039CC] hover:to-[#0047FF] text-white py-6 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin mr-2" />
                          Processing Payment...
                        </>
                      ) : (
                        <>
                          <CreditCard className="w-5 h-5 mr-2" />
                          Pay ₹{amount.toLocaleString()}
                        </>
                      )}
                    </Button>
                  </div>
                </>
              ) : (
                /* Success/Failure State */
                <div className="p-12 text-center">
                  {paymentStatus === 'success' ? (
                    <>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', duration: 0.5 }}
                        className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                      >
                        <CheckCircle className="w-12 h-12 text-green-600" />
                      </motion.div>
                      <h2 className="text-2xl text-gray-900 mb-2">Payment Successful!</h2>
                      <p className="text-gray-600">Your transaction has been completed</p>
                      <p className="text-sm text-gray-500 mt-4">Amount: ₹{amount.toLocaleString()}</p>
                    </>
                  ) : (
                    <>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', duration: 0.5 }}
                        className="bg-red-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                      >
                        <XCircle className="w-12 h-12 text-red-600" />
                      </motion.div>
                      <h2 className="text-2xl text-gray-900 mb-2">Payment Failed</h2>
                      <p className="text-gray-600 mb-6">Please try again with a different method</p>
                      <Button
                        onClick={() => setPaymentStatus('idle')}
                        className="bg-[#0047FF] hover:bg-[#0039CC] text-white"
                      >
                        Try Again
                      </Button>
                    </>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
