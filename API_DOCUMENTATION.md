# API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All API endpoints currently don't require authentication. (Firebase Authentication can be added in future versions)

---

## Chat API

### Endpoint: POST `/api/chat`

Generate AI responses for educational queries.

#### Request Body
```json
{
  "message": "string (required)",
  "mode": "answer|quiz|summary (required)"
}
```

#### Parameters
- **message**: The user's query or content
- **mode**: Type of response needed
  - `answer` - Answer educational questions directly
  - `quiz` - Generate 5 quiz questions with answers
  - `summary` - Summarize provided content into bullet points

#### Response (Success)
```json
{
  "success": true,
  "reply": "AI-generated response text"
}
```

#### Response (Error)
```json
{
  "success": false,
  "error": "Error message"
}
```

#### Example Request
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Explain photosynthesis in simple terms",
    "mode": "answer"
  }'
```

#### Example Response
```json
{
  "success": true,
  "reply": "Photosynthesis is a process used by plants to convert light energy from the sun into chemical energy stored in glucose. It occurs in two main stages: the light-dependent reactions in the thylakoid membrane, and the light-independent reactions (Calvin Cycle) in the stroma."
}
```

---

## Registration API

### Endpoint: POST `/api/register`

Register a new student and trigger welcome email notification.

#### Request Body
```json
{
  "name": "string (required)",
  "email": "string (required)",
  "phone": "string (optional)",
  "subject": "string (optional)"
}
```

#### Parameters
- **name**: Student's full name
- **email**: Student's email address
- **phone**: Student's phone number (optional)
- **subject**: Subject of interest (optional)

#### Response (Success)
```json
{
  "success": true,
  "id": "firestore_document_id"
}
```

#### Response (Error)
```json
{
  "success": false,
  "error": "Error message"
}
```

#### Example Request
```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "subject": "Mathematics"
  }'
```

#### Example Response
```json
{
  "success": true,
  "id": "FxqBvM8qJ9kL0pQ1rS2t"
}
```

#### Automatic Actions
- ✅ Student data stored in Firestore `students` collection
- ✅ Welcome email sent via nodemailer (if configured)
- ✅ Timestamp recorded automatically

---

## Notification API

### Endpoint: POST `/api/notify`

Send AI-generated welcome email to student. (Internal use)

#### Request Body
```json
{
  "name": "string",
  "email": "string",
  "subject": "string"
}
```

#### Response
```json
{
  "success": true,
  "message": "Welcome email sent"
}
```

#### How It Works
1. Receives student information
2. Generates personalized welcome message using OpenAI
3. Sends email via Gmail SMTP
4. Returns success status

---

## Error Handling

### Common Error Responses

#### 400 - Bad Request
```json
{
  "success": false,
  "error": "Name and email are required"
}
```

#### 500 - Server Error
```json
{
  "success": false,
  "error": "Something went wrong"
}
```

### Error Codes Reference
| Code | Message | Solution |
|------|---------|----------|
| 400 | Missing required fields | Check request body |
| 429 | Rate limited | Wait and retry |
| 500 | Server error | Check server logs |
| 503 | Service unavailable | Retry later |

---

## Rate Limiting

Currently no rate limiting is implemented. For production, add:
- 100 requests per minute per IP
- 1000 requests per hour per IP

---

## CORS Configuration

All endpoints allow requests from:
- `localhost:3000`
- `http://localhost:3000`
- `https://yourdomain.com` (production)

---

## Testing Endpoints

### Using cURL

**Chat API**:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What is AI?","mode":"answer"}'
```

**Register API**:
```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com"}'
```

### Using Postman

1. Import endpoints into Postman
2. Set request method to POST
3. Add headers: `Content-Type: application/json`
4. Add JSON body
5. Send request

---

## Response Times

Typical response times (on production):
- Chat endpoint: 2-5 seconds (depends on OpenAI API)
- Register endpoint: 0.5-1 second
- Notification endpoint: 1-2 seconds

---

## Security Notes

- All API keys are stored in `.env.local` (not exposed)
- OpenAI calls happen on server-side only
- Input validation on all endpoints
- HTTPS recommended for production
- Consider adding authentication headers for future versions

---

## Changelog

### v0.1.0 (Current)
- ✅ Chat API with 3 modes
- ✅ Student registration
- ✅ Email notifications
- ✅ Basic error handling

### Future Features
- [ ] User authentication
- [ ] Rate limiting
- [ ] Analytics tracking
- [ ] Webhook support
- [ ] API versioning (v2)
