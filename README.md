# EduGeeks AI Assistant

An industry-grade, production-ready AI-powered educational platform. Features a smart chat assistant, quiz generator, and automated student registration with email/SMS/WhatsApp notifications. Built with Next.js 16, React 19, TypeScript, Tailwind CSS, Gemini AI, Firebase, Gmail, and Twilio.

---

## 🚀 Features

- **AI Chat Assistant**: Answer questions, generate quizzes, summarize notes (Gemini API)
- **Student Registration**: Register students with email and WhatsApp/SMS notifications
- **Email Notifications**: AI-generated welcome emails (Gmail SMTP)
- **WhatsApp/SMS Notifications**: Twilio integration with SMS fallback
- **Secure Data Storage**: Firebase Firestore
- **Production Security**: Hardened config, memory-leak prevention, strict env var handling

---

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (serverless)
- **AI**: Google Gemini API
- **Database**: Firebase Firestore
- **Email**: Nodemailer (Gmail App Password)
- **Notifications**: Twilio (WhatsApp/SMS)
- **Deployment**: Vercel (recommended)

---

## 📦 Project Structure

```
edugeeks-ai-assistant/
├── app/
│   ├── page.tsx            # Home page (AI Assistant)
│   ├── register/page.tsx   # Student registration form
│   └── api/
│       ├── chat/route.ts   # AI chat endpoint
│       ├── register/route.ts # Registration endpoint
│       └── notify/route.ts # Notification endpoint
├── components/
│   └── Navbar.tsx          # Navigation bar
├── lib/
│   ├── firebase.ts         # Firebase config
│   └── gemini.ts           # Gemini API client
├── public/
├── next.config.ts          # Security & build config
├── .env.example            # Env var template
├── .gitignore              # Security rules
└── README.md
```

---

## ⚡ Quick Start

```bash
# 1. Clone repository
git clone <repo-url>
cd edugeeks-ai-assistant

# 2. Install dependencies
npm install

# 3. Copy and fill environment variables
cp .env.example .env.local
# Edit .env.local with your real API keys

# 4. Run locally
npm run dev
# Visit http://localhost:3000
```

---

## 🔐 Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```
GEMINI_API_KEY=your_gemini_api_key
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
TWILIO_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE=+1234567890
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
```

---

## 🧩 Main Routes

| Route         | Description                |
|-------------- |---------------------------|
| `/`           | AI Chat Assistant          |
| `/register`   | Student Registration Form  |

---

## 📚 API Endpoints

### POST `/api/chat`
**Body:** `{ message: string, mode: "answer"|"quiz"|"summary" }`
**Response:** `{ success: boolean, reply: string }`

### POST `/api/register`
**Body:** `{ name, email, phone, subject }`
**Response:** `{ success: boolean, id: string }`

### POST `/api/notify`
**Body:** `{ name, email, phone, subject }`
**Response:** `{ success: boolean, notifications: { email, sms }, aiMessage }`

---

## 🧠 Part 3 — Prompt Engineering

### Prompts Used
- **Answer Mode:**
  - "You are an expert tutor. Answer the following question in a clear, concise, and accurate way."
- **Quiz Mode:**
  - "Generate 5 practice questions (with answers) for the following topic."
- **Summary Mode:**
  - "Summarize the following notes into concise bullet points."
- **Welcome Message (Registration):**
  - "Create a warm, encouraging welcome message for a new student. Keep it concise (2-3 sentences). Name: {name}, Subject Interest: {subject}"

### Prompt Optimization Logic
- Prompts are tailored for each mode to maximize relevance and minimize ambiguity.
- System prompts set clear role and output format expectations for the AI.
- For quiz and summary, explicit instructions for structure (numbered list, bullet points) are included.
- Registration prompt includes student name and subject for personalization.

### Hallucination Prevention Strategy
- **Low temperature** (0.4–0.7) for deterministic, factual responses.
- **Restrictive system prompts** to keep answers on-topic.
- **Input validation**: Only valid, non-empty user input is sent to the AI.
- **Output structure**: Prompts require lists, answers, or summaries in clear formats.
- **Timeouts**: AI requests are limited to 10 seconds to avoid runaway completions.

---

## 🏛️ Part 4 — System Design

### API Security
- All API keys and credentials are stored in environment variables, never in code.
- `.gitignore` excludes all `.env*` files to prevent leaks.
- Security headers set for all API routes: `X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`.
- No sensitive data is ever sent to the frontend.
- Input validation on all endpoints (required fields, email/phone format).

### Token Optimization
- Gemini API requests use concise prompts and limit `maxOutputTokens` to 150 for welcome messages.
- Only essential data is sent to AI and email/SMS APIs.
- No unnecessary data is stored or transmitted.

### Scaling Strategy
- Built on Next.js serverless API routes (auto-scaled by Vercel).
- Stateless endpoints: each request is independent, no session memory required.
- Email transporter uses connection pooling to prevent memory leaks under load.
- Firebase and Twilio are cloud-hosted and scale automatically.
- No long-running background jobs; all notifications are sent per-request.

### Data Handling
- Student data is stored in Firebase Firestore (secure, scalable, real-time DB).
- Only required fields are stored: name, email, phone, subject, createdAt.
- No sensitive data (like passwords) is stored.
- All notification failures are logged but do not block registration.
- Data access is server-side only; frontend uses API routes for all operations.

---

## 🚀 Deployment (Vercel Recommended)

1. **Push to GitHub** (ensure `.env.local` is in `.gitignore`)
2. **Import repo on [vercel.com](https://vercel.com)**
3. **Set environment variables** in Vercel dashboard
4. **Deploy** (auto or with `vercel deploy --prod`)

---

## 🧪 Post-Deployment Checklist

- [ ] Home page loads at `/`
- [ ] Chat assistant works (ask a question)
- [ ] Registration form submits and saves to Firebase
- [ ] Email notification received
- [ ] WhatsApp/SMS notification received (if phone provided)
- [ ] No errors in Vercel logs

---

## 🛡️ Troubleshooting

**Email not sending?**
- Check EMAIL_USER/EMAIL_PASS (Gmail App Password, 2FA enabled)
- Check spam folder

**Twilio SMS/WhatsApp not working?**
- Check phone format (+1234567890)
- Verify Twilio SID/token/phone
- For WhatsApp: join Twilio sandbox with your phone

**Gemini API not working?**
- Check GEMINI_API_KEY
- Ensure Google AI Studio API enabled

**Build fails?**
- Run `npm run lint` and `npm run build` locally
- Check for missing env vars

---

## 📄 License

MIT License

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ by EduGeeks Team
