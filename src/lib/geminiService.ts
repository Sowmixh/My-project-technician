// Gemini API Integration for TECHZO Chatbot
// API key is securely stored in Supabase secrets and accessed via backend
// No need to add API key here - it's handled server-side for security

import { projectId, publicAnonKey } from '../utils/supabase/info';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatContext {
  userRole: string;
  products?: any[];
  technicians?: any[];
  orders?: any[];
  services?: any[];
  userName?: string;
}

export const geminiService = {
  // Send message to Gemini API with context via secure backend
  sendMessage: async (message: string, context: ChatContext): Promise<string> => {
    try {
      // Call secure backend endpoint
      const backendUrl = `https://${projectId}.supabase.co/functions/v1/make-server-6983f142/gemini/chat`;
      
      const response = await fetch(backendUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          message,
          context
        })
      });

      const data = await response.json();

      if (!response.ok) {
        // If API key not configured, use intelligent mock responses
        if (response.status === 400 && data.error?.includes('API key not configured')) {
          console.info('ℹ️ Gemini API key not configured - using intelligent mock responses');
          return getIntelligentMockResponse(message, context);
        }
        
        console.error('Backend API Error:', data);
        // Fallback to intelligent mock response
        return getIntelligentMockResponse(message, context);
      }

      if (data.success && data.response) {
        return data.response;
      }
      
      // Fallback to intelligent mock response
      return getIntelligentMockResponse(message, context);
    } catch (error) {
      console.error('Error calling Gemini backend:', error);
      // Fallback to intelligent mock response
      return getIntelligentMockResponse(message, context);
    }
  }
};

// Intelligent mock responses using real-time context (fallback when API unavailable)
function getIntelligentMockResponse(message: string, context: ChatContext): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerMessage = message.toLowerCase();
      
      // Product recommendations with real data
      if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest') || lowerMessage.includes('best') || lowerMessage.includes('buy')) {
        if (context.products && context.products.length > 0) {
          // Brand-specific recommendations
          if (lowerMessage.includes('samsung')) {
            const samsungProducts = context.products.filter(p => p.brand.toLowerCase() === 'samsung');
            if (samsungProducts.length > 0) {
              const product = samsungProducts[0];
              resolve(`I recommend the **${product.name}** by Samsung! It's priced at ₹${product.price.toLocaleString()} with a ${product.rating}/5 rating. Key features include: ${product.features.slice(0, 3).join(', ')}. ${product.inStock ? 'It\'s in stock and ready for delivery!' : 'Currently out of stock, but we can notify you when available.'}`);
              return;
            }
          }
          
          // Category-specific recommendations
          const categories = ['refrigerator', 'washing machine', 'microwave', 'air conditioner', 'water purifier', 'air purifier', 'dishwasher', 'television', 'tv', 'ac'];
          for (const category of categories) {
            if (lowerMessage.includes(category)) {
              const categoryProducts = context.products.filter(p => 
                p.category.toLowerCase().includes(category) || p.name.toLowerCase().includes(category)
              );
              if (categoryProducts.length > 0) {
                // Sort by rating
                categoryProducts.sort((a, b) => b.rating - a.rating);
                const topProducts = categoryProducts.slice(0, 2);
                let response = `Based on ratings, here are my top recommendations:\n\n`;
                topProducts.forEach((product, idx) => {
                  response += `${idx + 1}. **${product.name}** (${product.brand})\n   ₹${product.price.toLocaleString()} | ${product.rating}⭐ | ${product.reviews} reviews\n   ${product.features.slice(0, 2).join(', ')}\n\n`;
                });
                response += `Would you like more details about any of these products?`;
                resolve(response);
                return;
              }
            }
          }
          
          // Budget-based recommendations
          if (lowerMessage.includes('budget') || lowerMessage.includes('cheap') || lowerMessage.includes('affordable')) {
            const affordableProducts = context.products
              .filter(p => p.price < 30000)
              .sort((a, b) => a.price - b.price)
              .slice(0, 3);
            if (affordableProducts.length > 0) {
              let response = `Here are some budget-friendly options:\n\n`;
              affordableProducts.forEach((product, idx) => {
                response += `${idx + 1}. ${product.name} - ₹${product.price.toLocaleString()} (${product.rating}⭐)\n`;
              });
              resolve(response);
              return;
            }
          }
          
          // Premium recommendations
          if (lowerMessage.includes('premium') || lowerMessage.includes('best quality') || lowerMessage.includes('high end')) {
            const premiumProducts = context.products
              .filter(p => p.price > 40000)
              .sort((a, b) => b.rating - a.rating)
              .slice(0, 3);
            if (premiumProducts.length > 0) {
              let response = `Here are our premium recommendations:\n\n`;
              premiumProducts.forEach((product, idx) => {
                response += `${idx + 1}. ${product.name} - ₹${product.price.toLocaleString()} (${product.rating}⭐)\n`;
              });
              resolve(response);
              return;
            }
          }
          
          // General recommendation
          const topRated = [...context.products].sort((a, b) => b.rating - a.rating).slice(0, 3);
          let response = `Here are our top-rated appliances:\n\n`;
          topRated.forEach((product, idx) => {
            response += `${idx + 1}. **${product.name}**\n   ${product.brand} | ₹${product.price.toLocaleString()} | ${product.rating}⭐\n\n`;
          });
          resolve(response);
          return;
        }
      }
      
      // Technician matching with real data
      if (lowerMessage.includes('technician') || lowerMessage.includes('repair') || lowerMessage.includes('service')) {
        if (lowerMessage.includes('book') || lowerMessage.includes('schedule') || lowerMessage.includes('need')) {
          if (context.technicians && context.technicians.length > 0) {
            const verifiedTechs = context.technicians.filter(t => t.verified).sort((a, b) => b.rating - a.rating);
            if (verifiedTechs.length > 0) {
              let response = `I can help you find the perfect technician! Here are our top-rated verified technicians:\n\n`;
              verifiedTechs.slice(0, 3).forEach((tech, idx) => {
                response += `${idx + 1}. ${tech.name} - ${tech.rating}⭐ rating | ✓ Verified\n`;
              });
              response += `\nTo book a service:\n1. Go to "Service Requests"\n2. Fill in appliance details and issue\n3. Select your preferred date\n4. Submit - we'll assign the best technician!`;
              resolve(response);
              return;
            }
          }
          resolve(`To book a technician:\n1. Navigate to "Service Requests" in your dashboard\n2. Select your appliance type (AC, Refrigerator, Washing Machine, etc.)\n3. Describe the issue you're facing\n4. Choose your preferred service date\n5. Submit the request\n\nOur system will automatically match you with the best-rated verified technician in your area!`);
          return;
        }
        
        if (lowerMessage.includes('earnings') || lowerMessage.includes('payment')) {
          resolve(`As a technician, you can view your earnings in the "History" section. Earnings are calculated based on:\n• Completed service jobs\n• Customer ratings and tips\n• Complexity of repairs\n\nPayments are processed weekly to your registered bank account every Monday.`);
          return;
        }
      }
      
      // Order tracking with real data
      if (lowerMessage.includes('track') || lowerMessage.includes('order') || lowerMessage.includes('delivery')) {
        if (context.orders && context.orders.length > 0) {
          const recentOrder = context.orders[0];
          resolve(`Your most recent order #${recentOrder.id} for ${recentOrder.item || recentOrder.product_name} is currently **${recentOrder.status}**. ${
            recentOrder.status === 'ordered' ? 'Your order is being processed and will ship soon.' :
            recentOrder.status === 'shipped' ? 'Your order is on the way! Expected delivery in 2-3 days.' :
            'Your order has been delivered! Hope you enjoy your purchase! 🎉'
          }\n\nYou can track all your orders in the "My Orders" section.`);
          return;
        }
        resolve(`To track your orders:\n1. Go to "My Orders" in your dashboard\n2. You'll see all your orders with real-time status updates\n3. Click on any order for detailed tracking information\n\nOrder statuses: Ordered → Shipped → Delivered`);
        return;
      }
      
      // Payment help
      if (lowerMessage.includes('payment') || lowerMessage.includes('pay') || lowerMessage.includes('upi')) {
        resolve(`TECHZO supports 5 secure payment methods:\n• Razorpay - Cards, UPI, Net Banking\n• PhonePe - UPI payments\n• Google Pay - UPI payments\n• Paytm - Wallet & UPI\n• PayPal - International payments\n\nAll transactions are encrypted and secure. You can view payment history in the "Payments" section. Need help with a specific payment?`);
        return;
      }
      
      // Service request status
      if (context.services && context.services.length > 0 && (lowerMessage.includes('status') || lowerMessage.includes('request'))) {
        const recentService = context.services[0];
        resolve(`Your recent service request #${recentService.id} for ${recentService.appliance} (${recentService.issue}) is currently **${recentService.status}**. ${
          recentService.status === 'pending' ? 'We\'re finding the best technician for your request.' :
          recentService.status === 'accepted' ? 'A technician has accepted your request and will contact you soon!' :
          'Service has been completed. Please rate your experience!'
        }`);
        return;
      }
      
      // Brand comparisons
      if (lowerMessage.includes('vs') || lowerMessage.includes('compare') || lowerMessage.includes('difference')) {
        const brands = ['samsung', 'lg', 'whirlpool', 'daikin', 'kent', 'dyson', 'bosch', 'sony'];
        const mentionedBrands = brands.filter(brand => lowerMessage.includes(brand));
        
        if (mentionedBrands.length >= 2 && context.products) {
          const brand1Products = context.products.filter(p => p.brand.toLowerCase() === mentionedBrands[0]);
          const brand2Products = context.products.filter(p => p.brand.toLowerCase() === mentionedBrands[1]);
          
          if (brand1Products.length > 0 && brand2Products.length > 0) {
            const p1 = brand1Products[0];
            const p2 = brand2Products[0];
            resolve(`Comparing ${mentionedBrands[0].toUpperCase()} vs ${mentionedBrands[1].toUpperCase()}:\n\n**${p1.brand}**: ${p1.name}\n• Price: ₹${p1.price.toLocaleString()}\n• Rating: ${p1.rating}⭐ (${p1.reviews} reviews)\n• Features: ${p1.features.slice(0, 2).join(', ')}\n\n**${p2.brand}**: ${p2.name}\n• Price: ₹${p2.price.toLocaleString()}\n• Rating: ${p2.rating}⭐ (${p2.reviews} reviews)\n• Features: ${p2.features.slice(0, 2).join(', ')}\n\n${p1.rating > p2.rating ? `${p1.brand} has better ratings!` : `${p2.brand} has better ratings!`}`);
            return;
          }
        }
      }
      
      // Help and support
      if (lowerMessage.includes('help') || lowerMessage.includes('support') || lowerMessage.includes('how')) {
        resolve(`I'm here to help you with:\n\n🛍️ **Product Recommendations** - "Recommend a refrigerator"\n🔧 **Technician Matching** - "Book a technician for AC repair"\n📦 **Order Tracking** - "Track my order"\n💳 **Payment Support** - "Payment options"\n⭐ **Brand Comparisons** - "Samsung vs LG"\n\nWhat would you like help with?`);
        return;
      }
      
      // Cancel order
      if (lowerMessage.includes('cancel')) {
        resolve(`To cancel an order:\n1. Go to "My Orders"\n2. Select the order you want to cancel\n3. Click "Cancel Order" (available only for orders not yet shipped)\n4. Confirm cancellation\n\nRefunds are processed within 5-7 business days to your original payment method.`);
        return;
      }
      
      // Default personalized response
      resolve(`Thanks for your message, ${context.userName || 'there'}! I'm your TECHZO AI assistant powered by Gemini. I can help you with:\n\n• Product recommendations and comparisons\n• Technician matching for repairs\n• Order and delivery tracking\n• Payment support\n• Service request status\n\nCould you please provide more details about what you're looking for?`);
    }, 800);
  });
}
