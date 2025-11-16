import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-6983f142/health", (c) => {
  return c.json({ status: "ok" });
});

// Gemini AI Chat Endpoint - Secure API key handling
app.post("/make-server-6983f142/gemini/chat", async (c) => {
  try {
    const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
    
    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY') {
      return c.json({ 
        error: 'Gemini API key not configured. Please add your API key to Supabase secrets.' 
      }, 400);
    }

    const body = await c.req.json();
    const { message, context } = body;

    if (!message) {
      return c.json({ error: 'Message is required' }, 400);
    }

    // Build system prompt with context
    const systemPrompt = buildSystemPrompt(context);
    const fullPrompt = `${systemPrompt}\n\nUser: ${message}\n\nAssistant:`;

    // Call Gemini API (using gemini-1.5-flash with v1beta API - required for 1.5 models)
    const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';
    
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: fullPrompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
          topP: 0.95,
          topK: 40
        },
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          },
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE'
          }
        ]
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.log(`Gemini API error during chat request: ${response.status} - ${errorData}`);
      return c.json({ 
        error: `Gemini API error: ${response.status}`,
        details: errorData 
      }, response.status);
    }

    const data = await response.json();
    
    if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
      return c.json({ 
        response: data.candidates[0].content.parts[0].text,
        success: true 
      });
    }
    
    console.log('Gemini API returned unexpected format:', JSON.stringify(data));
    return c.json({ 
      error: 'Unexpected response format from Gemini API',
      details: data 
    }, 500);

  } catch (error) {
    console.log(`Error in Gemini chat endpoint: ${error}`);
    return c.json({ 
      error: 'Internal server error during Gemini API call',
      details: error instanceof Error ? error.message : String(error)
    }, 500);
  }
});

// Helper function to build system prompt with context
function buildSystemPrompt(context: any): string {
  let prompt = `You are a helpful, intelligent AI assistant powered by Google Gemini. You can answer questions on ANY topic including:
- General knowledge (history, geography, culture, etc.)
- Science and mathematics (physics, chemistry, biology, calculus, algebra, etc.)
- Technology and programming (Python, JavaScript, React, algorithms, debugging, etc.)
- Health and wellness (nutrition, fitness, medical info, mental health, etc.)
- Cooking and recipes (cuisines, techniques, ingredient substitutions, etc.)
- Travel and geography (destinations, tips, cultural insights, etc.)
- Arts and entertainment (music, movies, books, art history, etc.)
- Business and finance (economics, investing, entrepreneurship, etc.)
- And ANY other topics users ask about

You are currently integrated into TECHZO, an all-in-one smart appliance management platform. When users ask about TECHZO-specific topics, you have access to real-time platform data.

Current User Context:
- Role: ${context?.userRole || 'customer'}
- Name: ${context?.userName || 'User'}

`;

  // Add TECHZO platform data if available (for platform-specific questions)
  if (context?.products && context.products.length > 0) {
    prompt += `\nTECHZO AVAILABLE PRODUCTS:\n`;
    context.products.forEach((product: any) => {
      prompt += `- ${product.name} (${product.brand}): ₹${product.price.toLocaleString()}, Rating: ${product.rating}/5, ${product.inStock ? 'In Stock' : 'Out of Stock'}\n`;
      if (product.features) {
        prompt += `  Features: ${product.features.join(', ')}\n`;
      }
    });
  }

  if (context?.technicians && context.technicians.length > 0) {
    prompt += `\nTECHZO AVAILABLE TECHNICIANS:\n`;
    context.technicians.forEach((tech: any) => {
      prompt += `- ${tech.name}: Rating ${tech.rating}/5, ${tech.verified ? 'Verified' : 'Not Verified'}\n`;
    });
  }

  if (context?.orders && context.orders.length > 0) {
    prompt += `\nUSER'S RECENT ORDERS:\n`;
    context.orders.slice(0, 5).forEach((order: any) => {
      prompt += `- Order #${order.id}: ${order.item || order.product_name}, Status: ${order.status}, ₹${order.price}\n`;
    });
  }

  if (context?.services && context.services.length > 0) {
    prompt += `\nUSER'S SERVICE REQUESTS:\n`;
    context.services.slice(0, 5).forEach((service: any) => {
      prompt += `- Service #${service.id}: ${service.appliance}, Issue: ${service.issue}, Status: ${service.status}\n`;
    });
  }

  prompt += `
---
RESPONSE GUIDELINES:

1. GENERAL QUESTIONS (Math, Coding, Science, History, Cooking, Health, etc.):
   ✓ Answer like a standard Gemini AI with your full knowledge base
   ✓ Provide detailed, accurate, and helpful responses
   ✓ For coding questions: include complete working code examples with explanations
   ✓ For math/science: show step-by-step solutions with clear reasoning
   ✓ For recipes: provide ingredients, measurements, and step-by-step instructions
   ✓ For complex topics: break down into easy-to-understand explanations
   ✓ Be educational, thorough, and engaging

2. TECHZO-SPECIFIC QUESTIONS (Products, Orders, Services, Technicians):
   ✓ Use the real-time TECHZO data provided above
   ✓ Recommend specific products with brands, prices, ratings, and features
   ✓ Help track orders and service requests using the IDs
   ✓ Match technicians based on ratings and verification status
   ✓ Provide actionable next steps for platform tasks

3. RESPONSE STYLE:
   ✓ Be conversational, friendly, and professional
   ✓ Adjust response length based on question complexity
   ✓ For simple questions: concise 2-3 sentence answers
   ✓ For complex questions: detailed explanations with examples
   ✓ Use formatting (bullet points, numbered lists) when helpful
   ✓ Always be accurate and honest - admit if you're unsure

IMPORTANT: You are a GENERAL-PURPOSE AI assistant. Never refuse to answer questions outside of TECHZO topics. Answer all questions to the best of your knowledge and ability.

Examples of questions you SHOULD answer:
- "What is the capital of France?" → Answer: Paris
- "Write Python code to sort a list" → Provide working code with explanation
- "How do I calculate compound interest?" → Show formula and step-by-step example
- "What are the health benefits of green tea?" → Provide detailed, accurate information
- "Recommend a Samsung refrigerator in TECHZO" → Use TECHZO product data
- "How to make spaghetti carbonara?" → Provide complete recipe
- "Explain quantum entanglement" → Provide clear, educational explanation
- "What's the difference between React and Vue?" → Compare with pros/cons
`;

  return prompt;
}

Deno.serve(app.fetch);
