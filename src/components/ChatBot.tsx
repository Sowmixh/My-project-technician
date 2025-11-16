import { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { geminiService, ChatMessage } from '../lib/geminiService';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';

interface ChatBotProps {
  userRole: string;
  userData?: any;
  products?: any[];
  technicians?: any[];
  orders?: any[];
  services?: any[];
}

export function ChatBot({ 
  userRole, 
  userData,
  products = [],
  technicians = [],
  orders = [],
  services = []
}: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: `Hi ${userData?.name || 'there'}! 👋 I'm your TECHZO AI assistant powered by Gemini. I can help you with product recommendations, technician matching, order tracking, and more. What can I help you with today?`
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Dynamic quick prompts based on user role and data
  const getQuickPrompts = () => {
    if (userRole === 'customer') {
      const prompts = ['Recommend a product'];
      if (orders.length > 0) prompts.push('Track my order');
      if (services.length > 0) prompts.push('Service status');
      else prompts.push('Book a technician');
      return prompts;
    } else if (userRole === 'technician') {
      return ['Available jobs', 'My earnings', 'How to accept job'];
    } else if (userRole === 'delivery') {
      return ['Active deliveries', 'Mark as delivered', 'Delivery help'];
    } else if (userRole === 'admin') {
      return ['Platform stats', 'Manage users', 'Approve technicians'];
    }
    return ['Help', 'How it works'];
  };

  const quickPrompts = getQuickPrompts();

  const handleSendMessage = async (messageText?: string) => {
    const text = messageText || input.trim();
    if (!text) return;

    const userMessage: ChatMessage = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Build context with real-time data
      const context = {
        userRole,
        userName: userData?.name,
        products,
        technicians,
        orders,
        services
      };

      const response = await geminiService.sendMessage(text, context);
      const assistantMessage: ChatMessage = { role: 'assistant', content: response };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again or contact support at support@techzo.com.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-[#0047FF] to-pink-500 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle className="w-6 h-6" />
        {/* Notification badge */}
        <motion.div
          className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Sparkles className="w-3 h-3" />
        </motion.div>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-96 h-[550px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0047FF] via-purple-500 to-pink-500 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <MessageCircle className="w-5 h-5" />
                  <Sparkles className="w-3 h-3 absolute -top-1 -right-1 animate-pulse" />
                </div>
                <div>
                  <h3 className="flex items-center gap-1">
                    TECHZO AI Assistant
                  </h3>
                  <p className="text-xs opacity-90">Powered by Google Gemini</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/20 rounded-lg p-1 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-[#F8F9FB] to-blue-50/30">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-[#0047FF] to-pink-500 text-white'
                        : 'bg-white text-gray-900 shadow-sm border border-gray-100'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line leading-relaxed">{msg.content}</p>
                    {msg.role === 'assistant' && idx === messages.length - 1 && !isLoading && (
                      <p className="text-xs opacity-60 mt-1">Powered by Gemini AI</p>
                    )}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white text-gray-900 rounded-2xl px-4 py-3 shadow-sm border border-gray-100 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-[#0047FF]" />
                    <span className="text-sm text-gray-600">AI is thinking...</span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Quick Prompts */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 space-y-2 bg-gradient-to-b from-blue-50/30 to-white">
                <p className="text-xs text-gray-600 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Quick actions:
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((prompt, idx) => (
                    <motion.button
                      key={idx}
                      onClick={() => handleSendMessage(prompt)}
                      className="text-xs bg-white text-[#0047FF] px-3 py-1.5 rounded-full border border-[#0047FF] hover:bg-gradient-to-r hover:from-[#0047FF] hover:to-pink-500 hover:text-white transition-all shadow-sm"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {prompt}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                  placeholder="Ask me anything..."
                  className="flex-1 border-gray-300 focus:border-[#0047FF] focus:ring-[#0047FF] rounded-xl"
                  disabled={isLoading}
                />
                <Button
                  onClick={() => handleSendMessage()}
                  disabled={isLoading || !input.trim()}
                  className="bg-gradient-to-r from-[#0047FF] to-pink-500 hover:from-[#0039CC] hover:to-pink-600 text-white rounded-xl"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                AI-powered by Google Gemini
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
