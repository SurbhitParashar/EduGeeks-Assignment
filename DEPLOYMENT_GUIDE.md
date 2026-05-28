# EduGeeks Project Setup & Deployment Guide

## Quick Start

### 1. Prerequisites
- Node.js 16+ 
- npm or yarn
- Firebase project
- OpenAI API key
- Gmail account (for notifications)

### 2. Local Setup

```bash
# Clone the project
cd edugeeks-ai-assistant

# Install dependencies
npm install

# Create .env.local
cp .env.example .env.local

# Update .env.local with your credentials
nano .env.local

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Setting Up Services

### Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable Firestore Database
4. Create a collection named `students`
5. Copy project credentials to `.env.local`

### OpenAI Setup

1. Go to [OpenAI Platform](https://platform.openai.com)
2. Create API key
3. Add to `.env.local` as `OPENAI_API_KEY`

### Gmail Setup for Email Notifications

1. Enable 2-Factor Authentication on Gmail
2. Generate [App Password](https://myaccount.google.com/apppasswords)
3. Use app password in `.env.local` as `EMAIL_PASS`

## Project Structure

```
edugeeks-ai-assistant/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/route.js          # AI Chat API
│   │   │   ├── register/route.js      # Registration API
│   │   │   └── notify/route.js        # Email Notification API
│   │   ├── dashboard/page.js          # Analytics Dashboard
│   │   ├── register/page.js           # Registration Page
│   │   ├── page.js                    # Home/Chat Page
│   │   ├── layout.js                  # Root Layout
│   │   └── globals.css                # Global Styles
│   ├── components/
│   │   ├── ChatBox.js                 # Chat UI Component
│   │   ├── Navbar.js                  # Navigation Component
│   │   └── RegisterForm.js            # Registration Form Component
│   └── lib/
│       ├── firebase.js                # Firebase Config
│       └── openai.js                  # OpenAI Client
├── public/                            # Static files
├── .env.local                         # Environment variables
├── .env.example                       # Environment template
├── next.config.js                     # Next.js configuration
├── package.json                       # Dependencies
├── tailwind.config.js                 # Tailwind CSS config
└── README.md                          # Documentation
```

## Key Features

### 1. AI Chat Assistant (`/`)
- **Answer Questions**: Get accurate educational answers
- **Generate Quiz**: Create 5 quiz questions with answers
- **Summarize Notes**: Convert lengthy content to bullet points

**Hallucination Prevention**:
- Temperature: 0.4 (Low creativity)
- Restrictive prompts
- Context validation
- Input sanitization

### 2. Student Registration (`/register`)
- Collect student information
- Store in Firebase Firestore
- Trigger AI-generated welcome email
- Validation on both client & server

### 3. Analytics Dashboard (`/dashboard`)
- Total students registered
- Quiz requests count
- Notifications sent
- Recent activity feed

## API Documentation

### POST `/api/chat`

**Purpose**: Generate AI responses for educational queries

**Request**:
```json
{
  "message": "Explain photosynthesis",
  "mode": "answer"
}
```

**Modes**:
- `answer` - Answer educational questions
- `quiz` - Generate 5 quiz questions
- `summary` - Summarize provided content

**Response**:
```json
{
  "success": true,
  "reply": "Photosynthesis is the process..."
}
```

### POST `/api/register`

**Purpose**: Register new student

**Request**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "subject": "Mathematics"
}
```

**Response**:
```json
{
  "success": true,
  "id": "firestore_document_id"
}
```

### POST `/api/notify`

**Purpose**: Send welcome email (internal)

**Request**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Mathematics"
}
```

## Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Set environment variables in Vercel dashboard
# - OPENAI_API_KEY
# - FIREBASE_* (all Firebase vars)
# - EMAIL_USER
# - EMAIL_PASS
```

### Deploy to Other Platforms

**Railway.app**:
```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

**Render**:
1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Add environment variables
5. Deploy

## Performance Optimization

### Token Usage
- Prompt: ~40 tokens (avg)
- Response: ~150 tokens (avg)
- Cost: ~$0.002 per request (GPT-3.5)

### Caching (Future)
```javascript
// Cache responses for similar queries
const Cache = new Map();
if (Cache.has(message)) return Cache.get(message);
```

### Database Queries
- Index `createdAt` in Firestore
- Limit queries to last 100 records
- Use pagination for dashboard

## Security Checklist

- [ ] All API keys in `.env.local` (never commit)
- [ ] CORS configured properly
- [ ] Input validation on all endpoints
- [ ] Rate limiting implemented
- [ ] Firebase security rules set
- [ ] HTTPS enabled (production)
- [ ] SQL injection prevention
- [ ] XSS prevention with React escaping

## Troubleshooting

### Issue: "OpenAI API Error"
**Solution**:
```bash
# Check API key
echo $OPENAI_API_KEY

# Verify account has credits
# Visit https://platform.openai.com/account/billing/overview
```

### Issue: "Firebase Connection Error"
**Solution**:
```bash
# Verify .env.local has all Firebase variables
# Check Firestore database is enabled
# Verify collection 'students' exists
```

### Issue: "Email Not Sending"
**Solution**:
```bash
# Enable Gmail App Password
# Use correct app password in EMAIL_PASS
# Enable "Less secure apps" (if not using app password)
```

### Issue: Build Fails
**Solution**:
```bash
# Clear cache
rm -rf .next node_modules
npm install

# Build
npm run build
```

## Development Workflow

```bash
# 1. Create feature branch
git checkout -b feature/your-feature

# 2. Make changes
npm run dev

# 3. Test locally
# Visit http://localhost:3000

# 4. Commit
git add .
git commit -m "feat: add new feature"

# 5. Push
git push origin feature/your-feature

# 6. Create Pull Request on GitHub
```

## Testing

```bash
# Run linter
npm run lint

# Build test
npm run build

# Start production build
npm start
```

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `OPENAI_API_KEY` | OpenAI API key | `sk_test_...` |
| `FIREBASE_API_KEY` | Firebase API key | `AIzaSy...` |
| `FIREBASE_AUTH_DOMAIN` | Firebase auth domain | `project.firebaseapp.com` |
| `FIREBASE_PROJECT_ID` | Firebase project ID | `project-id` |
| `FIREBASE_STORAGE_BUCKET` | Firebase storage bucket | `project.appspot.com` |
| `FIREBASE_MESSAGING_SENDER_ID` | Firebase sender ID | `123456789` |
| `FIREBASE_APP_ID` | Firebase app ID | `1:123:web:abc` |
| `EMAIL_USER` | Gmail address | `your@gmail.com` |
| `EMAIL_PASS` | Gmail app password | `16-char password` |
| `TWILIO_SID` | Twilio account SID | `ACxxxxxxxx` |
| `TWILIO_AUTH_TOKEN` | Twilio auth token | `xxxxxxxx` |
| `TWILIO_PHONE` | Twilio phone number | `+1234567890` |

## Future Enhancements

### Phase 1 (Current)
- ✅ AI Chat Assistant
- ✅ Student Registration
- ✅ Email Notifications
- ✅ Analytics Dashboard

### Phase 2 (Planned)
- [ ] User Authentication (Firebase Auth)
- [ ] Real-time Chat with WebSockets
- [ ] Progress Tracking
- [ ] Learning Paths

### Phase 3 (Advanced)
- [ ] Mobile App (React Native)
- [ ] Voice AI (Web Speech API)
- [ ] Multilingual Support
- [ ] Video Streaming
- [ ] Offline Mode

## Support & Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Firebase Docs](https://firebase.google.com/docs)
- [OpenAI API](https://platform.openai.com/docs)
- [Tailwind CSS](https://tailwindcss.com)

## License

MIT License - Feel free to use this project for learning and commercial purposes.

---

**Last Updated**: May 26, 2026

For questions, create an issue on GitHub or contact the development team.
