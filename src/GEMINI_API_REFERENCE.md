# 🚀 Gemini API Quick Reference - TECHZO

## ✅ Current Configuration (Working)

### API Endpoint
```
https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent
```

### Key Details
| Parameter | Value | Why? |
|-----------|-------|------|
| **API Version** | `v1` | Stable production API (not `v1beta`) |
| **Model Name** | `gemini-1.5-flash` | Latest, fastest, most cost-effective |
| **Endpoint** | `generateContent` | Text generation method |
| **Authentication** | API Key (query param) | `?key=${GEMINI_API_KEY}` |

---

## 🔧 Generation Config

```typescript
generationConfig: {
  temperature: 0.7,      // Creativity (0.0-1.0)
  maxOutputTokens: 800,  // Max response length
  topP: 0.8,            // Diversity
  topK: 40              // Token sampling
}
```

### What Each Parameter Does:

**temperature** (0.0 - 1.0)
- `0.0` = Deterministic, consistent responses
- `0.7` = Balanced (current setting)
- `1.0` = Creative, varied responses

**maxOutputTokens** (1 - 2048)
- `400` = Short responses (faster)
- `800` = Medium responses (current setting)
- `2048` = Long responses (slower)

**topP** (0.0 - 1.0)
- Controls diversity of word selection
- `0.8` = Good balance (current setting)

**topK** (1 - 100)
- Number of tokens to consider
- `40` = Balanced (current setting)

---

## 🛡️ Safety Settings

```typescript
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
```

### Available Categories:
- `HARM_CATEGORY_HARASSMENT`
- `HARM_CATEGORY_HATE_SPEECH`
- `HARM_CATEGORY_SEXUALLY_EXPLICIT`
- `HARM_CATEGORY_DANGEROUS_CONTENT`

### Available Thresholds:
- `BLOCK_NONE` - No blocking
- `BLOCK_LOW_AND_ABOVE` - Block low and above
- `BLOCK_MEDIUM_AND_ABOVE` - Block medium and above (current)
- `BLOCK_HIGH_AND_ABOVE` - Block only high severity
- `BLOCK_ONLY_HIGH` - Block only high severity

---

## 📦 Request Format

```typescript
{
  contents: [{
    parts: [{
      text: "Your prompt here"
    }]
  }],
  generationConfig: { /* config */ },
  safetySettings: [ /* settings */ ]
}
```

---

## 📤 Response Format

```typescript
{
  candidates: [{
    content: {
      parts: [{
        text: "AI response here"
      }]
    },
    finishReason: "STOP",
    safetyRatings: [...]
  }]
}
```

---

## 🔑 API Key Management

### Get API Key:
https://makersuite.google.com/app/apikey

### Store in Supabase:
1. Dashboard → Project Settings
2. Edge Functions → Environment Variables
3. Create secret: `GEMINI_API_KEY`
4. Paste your key

### Access in Code:
```typescript
const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
```

---

## 📊 Rate Limits

### Free Tier
```
Rate: 60 requests/minute
Daily: 1,500 requests/day
Tokens: 1M per request
Cost: FREE
```

### How to Monitor:
- Check response headers for quota info
- Google Cloud Console → API Dashboard
- Look for "quota exceeded" errors

---

## 🎯 Available Models

| Model | Speed | Quality | Use Case |
|-------|-------|---------|----------|
| `gemini-1.5-flash` ⚡ | Fastest | Good | **Current (Recommended)** |
| `gemini-1.5-pro` | Slower | Best | High-quality responses |
| `gemini-2.0-flash-exp` | Fast | Experimental | Testing only |

**Why we use gemini-1.5-flash:**
- ✅ Fast responses (1-3 seconds)
- ✅ Cost-effective
- ✅ Perfect for chatbots
- ✅ 1M token context window
- ✅ Production-ready

---

## 🧪 Testing the API

### Using cURL:
```bash
curl -X POST \
  "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "contents": [{
      "parts": [{
        "text": "Hello, how are you?"
      }]
    }]
  }'
```

### Expected Response:
```json
{
  "candidates": [{
    "content": {
      "parts": [{
        "text": "Hello! I'm doing well, thank you for asking..."
      }]
    },
    "finishReason": "STOP"
  }]
}
```

---

## 🔧 Troubleshooting Quick Fixes

### 404 - Model Not Found
```typescript
// ❌ Wrong
'v1beta/models/gemini-pro'

// ✅ Correct
'v1/models/gemini-1.5-flash'
```

### 403 - Invalid API Key
1. Check key is correct
2. Verify key has Gemini API enabled
3. Check rate limits not exceeded

### 400 - Bad Request
- Verify JSON format is correct
- Check `contents` array structure
- Ensure `text` field exists

### 500 - Internal Error
- Retry after 1 second
- Check API status: https://status.cloud.google.com/

---

## 📁 File Locations

### Backend:
```
/supabase/functions/server/index.tsx
└── Line 50: API endpoint configuration
```

### Frontend Service:
```
/lib/geminiService.ts
└── Calls backend endpoint
```

### Environment:
```
Supabase Dashboard → Edge Functions
└── GEMINI_API_KEY secret
```

---

## ✅ Verification Checklist

- [x] API version is `v1` (not `v1beta`)
- [x] Model is `gemini-1.5-flash`
- [x] API key stored in Supabase secrets
- [x] CORS enabled in backend
- [x] Error handling implemented
- [x] Fallback system active
- [x] Rate limiting handled
- [x] Safety settings configured

---

## 🚀 Status: OPERATIONAL ✅

**Last Updated:** November 14, 2025  
**API Version:** v1  
**Model:** gemini-1.5-flash  
**Status:** Fully Working
