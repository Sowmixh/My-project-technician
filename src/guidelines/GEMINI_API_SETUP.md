# Gemini API Integration Guide for TECHZO

## Current Status
✅ **Chatbot is fully functional with intelligent mock responses**
The AI chatbot currently works with smart simulated responses that provide:
- Real-time product recommendations based on your actual product catalog
- Brand comparisons and price analysis
- Technician matching using your real technician data
- Order tracking with actual order information
- Service request status updates
- Personalized help based on user role and context

## To Enable Real Google Gemini API

### Step 1: Get Your Gemini API Key
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### Step 2: Add API Key to Your Project
1. Open `/lib/geminiService.ts`
2. Find line 5: `const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';`
3. Replace `'YOUR_GEMINI_API_KEY'` with your actual API key:
   ```typescript
   const GEMINI_API_KEY = 'AIzaSy...your-actual-key-here';
   ```
4. Save the file

### Step 3: Test the Integration
1. Open your TECHZO application
2. Click the chatbot button (bottom right corner)
3. Ask a question like "Recommend a refrigerator"
4. The chatbot will now use real Google Gemini AI!

## Chatbot Features

### For Customers:
- **Product Recommendations**: "Recommend a Samsung refrigerator"
- **Brand Comparisons**: "Compare Samsung vs LG"
- **Budget Suggestions**: "Show me affordable washing machines"
- **Order Tracking**: "Track my order"
- **Technician Booking**: "Book a technician for AC repair"
- **Payment Help**: "What payment methods are available?"

### For Technicians:
- **Job Information**: "Show me available jobs"
- **Earnings**: "How much have I earned?"
- **Job Help**: "How do I accept a job?"

### For Delivery Agents:
- **Active Deliveries**: "Show my active deliveries"
- **Delivery Instructions**: "How to mark as delivered?"

### For Admins:
- **Platform Stats**: "Show platform statistics"
- **User Management**: "How to approve technicians?"
- **Analytics**: "Show order trends"

## How It Works

The chatbot uses **context-aware AI** that:
1. Knows your role (customer, technician, delivery agent, admin)
2. Has access to your real-time data (products, orders, services, technicians)
3. Provides personalized recommendations based on:
   - Product ratings and reviews
   - Technician ratings and verification status
   - Your order history
   - Your service requests
   - Budget preferences
   - Brand preferences

## API Costs

Google Gemini API has a **generous free tier**:
- ✅ Free: First 60 requests per minute
- ✅ Free: Up to 1,500 requests per day
- ✅ Free: Up to 1 million tokens per month

This is more than enough for testing and small-scale production use!

## Troubleshooting

### If the chatbot shows errors:
1. Check your API key is correct in `/lib/geminiService.ts`
2. Ensure you have internet connectivity
3. Verify your API key is active in Google AI Studio
4. Check browser console for specific error messages

### If responses are slow:
- This is normal for the first request (cold start)
- Subsequent responses should be faster
- Consider upgrading to a paid tier for faster response times

## Privacy & Security

⚠️ **Important**: 
- Never commit your API key to public repositories
- Never share your API key with others
- In production, use environment variables for API keys
- TECHZO is designed for prototyping - don't use it for collecting real PII or sensitive data

## Need Help?

The chatbot works great with mock responses (current setup), so you can use it immediately without any API key! The intelligent mock responses use all your real data and provide accurate, helpful answers.

For real Gemini AI integration, follow the steps above and enjoy even more intelligent, natural conversations!
