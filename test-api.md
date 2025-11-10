# API Testing Guide

Testing the AI Resume Chatbot API deployed at: `https://sherwin-ai-chatbot.vercel.app`

## Quick Test Commands

### Linux / Mac / Git Bash

```bash
curl -X POST https://sherwin-ai-chatbot.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"question\": \"What is Sherwin's experience with JavaScript?\"}"
```

### Windows Command Prompt (CMD)

```cmd
curl -X POST https://sherwin-ai-chatbot.vercel.app/api/chat -H "Content-Type: application/json" -d "{\"question\": \"What is Sherwin's experience with JavaScript?\"}"
```

### Windows PowerShell

```powershell
curl -X POST https://sherwin-ai-chatbot.vercel.app/api/chat `
  -H "Content-Type: application/json" `
  -d '{\"question\": \"What is Sherwin experience with JavaScript?\"}'
```

**Or using Invoke-RestMethod (PowerShell):**

```powershell
$body = @{
    question = "What is Sherwin's experience with JavaScript?"
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://sherwin-ai-chatbot.vercel.app/api/chat" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body
```

---

## Example Test Questions

### 1. Programming Skills

```bash
curl -X POST https://sherwin-ai-chatbot.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"question\": \"What programming languages does Sherwin know?\"}"
```

### 2. Work Experience

```bash
curl -X POST https://sherwin-ai-chatbot.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"question\": \"Tell me about Sherwin's work experience\"}"
```

### 3. Projects

```bash
curl -X POST https://sherwin-ai-chatbot.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"question\": \"What projects has Sherwin worked on?\"}"
```

### 4. Technical Stack

```bash
curl -X POST https://sherwin-ai-chatbot.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"question\": \"What frameworks and technologies is Sherwin familiar with?\"}"
```

### 5. Education

```bash
curl -X POST https://sherwin-ai-chatbot.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"question\": \"What is Sherwin's educational background?\"}"
```

### 6. Cybersecurity

```bash
curl -X POST https://sherwin-ai-chatbot.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"question\": \"What cybersecurity experience does Sherwin have?\"}"
```

### 7. Contact Information

```bash
curl -X POST https://sherwin-ai-chatbot.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"question\": \"How can I contact Sherwin?\"}"
```

---

## Expected Response Format

### Success Response

```json
{
  "answer": "Based on Sherwin's resume, he has experience with JavaScript including..."
}
```

### Error Responses

**Missing Question:**
```json
{
  "error": "Question is required"
}
```

**API Error:**
```json
{
  "error": "Error contacting OpenRouter API"
}
```

**Configuration Error:**
```json
{
  "error": "API key not configured"
}
```

---

## Testing with Other Tools

### Postman

1. Create a new request
2. Set method to `POST`
3. URL: `https://sherwin-ai-chatbot.vercel.app/api/chat`
4. Headers: `Content-Type: application/json`
5. Body (raw JSON):
```json
{
  "question": "What is Sherwin's experience with JavaScript?"
}
```

### VS Code REST Client Extension

```http
POST https://sherwin-ai-chatbot.vercel.app/api/chat
Content-Type: application/json

{
  "question": "What is Sherwin's experience with JavaScript?"
}
```

### JavaScript Fetch

```javascript
fetch('https://sherwin-ai-chatbot.vercel.app/api/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    question: "What is Sherwin's experience with JavaScript?"
  })
})
  .then(response => response.json())
  .then(data => console.log(data.answer))
  .catch(error => console.error('Error:', error));
```

---

## Troubleshooting

### Issue: "Question is required" error
**Solution:** Make sure you're sending a JSON body with a `question` field.

### Issue: CORS error in browser
**Solution:** The API needs CORS middleware to be accessed from browser-based apps. Use server-side requests or add CORS support.

### Issue: No response or timeout
**Solution:** Check that the Vercel deployment is active and the environment variable `OPENROUTER_API_KEY` is configured in Vercel.

### Issue: "API key not configured" error
**Solution:** Ensure `OPENROUTER_API_KEY` is set in Vercel environment variables.

---

## Notes

- API endpoint: `/api/chat` (not `/api/chat.ts`)
- Method: `POST` only
- Content-Type: `application/json` required
- Request body must include `question` field
- Powered by OpenRouter API with DeepSeek R1 model
