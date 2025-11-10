# Debugging Guide - "Sorry, I couldn't find the info." Issue

## Problem
API returns `{"answer":"Sorry, I couldn't find the info."}` for all requests.

## What Was Fixed

### Enhanced Error Handling
The code now includes:
- ✅ Detailed console logging at each step
- ✅ Proper HTTP status code checking
- ✅ OpenRouter API error detection
- ✅ Response validation before parsing
- ✅ Added required OpenRouter headers (`HTTP-Referer`, `X-Title`)

### What to Check Now

## Step 1: Check Vercel Environment Variables

Your OpenRouter API key must be set in Vercel:

1. Go to your Vercel dashboard: https://vercel.com/dashboard
2. Select your project: `sherwin-ai-chatbot`
3. Go to **Settings** → **Environment Variables**
4. Verify that `OPENROUTER_API_KEY` exists and has the correct value
5. If missing or wrong, add/update it:
   - **Name**: `OPENROUTER_API_KEY`
   - **Value**: Your OpenRouter API key (starts with `sk-or-v1-...`)
   - **Environment**: Production, Preview, Development (all)
6. **Important**: After updating environment variables, you MUST redeploy:
   - Go to **Deployments** tab
   - Click the three dots on the latest deployment
   - Click **Redeploy**

## Step 2: Check Vercel Function Logs

After redeploying, test the API and check the logs:

1. Go to your Vercel dashboard
2. Select your project
3. Go to **Deployments** → Click on the latest deployment
4. Click on **Functions** tab
5. Click on `api/chat.ts`
6. You should see detailed logs like:

```
📤 Sending request to OpenRouter API...
Model: deepseek/deepseek-r1-0528:free
Question: What programming languages does Sherwin know?
📥 Response status: 200 OK
📦 Full API response: {...}
✅ Successfully generated answer
```

## Step 3: Common Issues and Solutions

### Issue 1: "API key not configured"
**Log shows**: `❌ API key not configured in environment variables`

**Solution**:
- Add `OPENROUTER_API_KEY` to Vercel environment variables
- Redeploy the project

### Issue 2: "401 Unauthorized"
**Log shows**: `❌ OpenRouter API error: 401`

**Solution**:
- Your API key is invalid or expired
- Get a new key from https://openrouter.ai/keys
- Update in Vercel environment variables
- Redeploy

### Issue 3: "402 Payment Required"
**Log shows**: `❌ OpenRouter API error: 402`

**Solution**:
- Free tier credits exhausted
- Add credits to your OpenRouter account at https://openrouter.ai/credits
- Or switch to a different free model

### Issue 4: Model not available
**Log shows**: `OpenRouter error: Model not found` or `Model not available`

**Solution**:
- The free model `deepseek/deepseek-r1-0528:free` might be unavailable
- Try alternative free models:
  - `meta-llama/llama-3.2-3b-instruct:free`
  - `google/gemini-flash-1.5:free`
  - `mistralai/mistral-7b-instruct:free`

Update in [api/chat.ts](api/chat.ts#L100):
```typescript
model: "meta-llama/llama-3.2-3b-instruct:free",
```

### Issue 5: Resume file not found
**Log shows**: Error reading `data/resume.txt`

**Solution**:
- Ensure `data/resume.txt` exists in your repository
- Verify it's not in `.gitignore`
- Commit and push it to GitHub
- Redeploy

## Step 4: Test Your API Key Directly

Test if your OpenRouter API key works:

```bash
curl https://openrouter.ai/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY_HERE" \
  -d '{
    "model": "deepseek/deepseek-r1-0528:free",
    "messages": [{"role": "user", "content": "Say hello"}]
  }'
```

**Expected response**:
```json
{
  "choices": [{
    "message": {
      "content": "Hello! How can I help you today?"
    }
  }]
}
```

**If you get an error**, your API key or model is the issue.

## Step 5: Check Project Files on Vercel

Ensure all files are deployed:

```bash
git status
git add .
git commit -m "Update API with enhanced error handling"
git push
```

Then check Vercel automatically redeploys.

## Step 6: View Live Logs

While testing, watch logs in real-time:

1. Vercel Dashboard → Your Project
2. Click **View Function Logs** button
3. Send a test request
4. Watch the logs appear in real-time

## Alternative: Local Testing

Test locally before deploying:

```bash
# Make sure .env file has your API key
echo "OPENROUTER_API_KEY=sk-or-v1-YOUR-KEY-HERE" > .env

# Install Vercel CLI
npm install -g vercel

# Run locally
vercel dev
```

Then test:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "What skills does Sherwin have?"}'
```

## Next Steps

1. ✅ Code is updated with better error handling
2. 🔍 Check Vercel environment variables
3. 🚀 Redeploy if you updated environment variables
4. 📊 Check Vercel function logs
5. 🧪 Test the API again
6. 📋 Report back what the logs show

The enhanced logging will now tell you **exactly** what's going wrong!
