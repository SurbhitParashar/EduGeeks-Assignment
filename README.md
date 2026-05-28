# EduGeeks AI Educational Assistant

An advanced educational platform powered by AI, featuring a chat assistant, quiz generation, student registration, and analytics dashboard.

## Features

- **AI Chat Assistant** - Answer questions, generate quizzes, summarize notes
- **Student Registration** - Register students with email notifications
- **Analytics Dashboard** - Track key metrics and analytics
- **Email Notifications** - AI-generated welcome emails for new students
- **Firebase Integration** - Secure student data storage
- **Gemini Integration** - Gemini-powered educational content

## Tech Stack

- **Frontend**: Next.js 15 (App Router)
- **Backend**: Next.js API Routes
- **Database**: Firebase Firestore
- **AI**: OpenAI API
- **Email**: Nodemailer
- **Notifications**: Nodemailer/Twilio
- **Deployment**: Vercel

## Installation

```bash
# Clone repository
git clone <repo-url>
cd edugeeks-ai-assistant

# Install dependencies
npm install

# Create .env.local file
cp .env.example .env.local
```

## Environment Variables

Create a `.env.local` file with:

```env
# Gemini
GEMINI_API_KEY=your_gemini_api_key

# Firebase
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
FIREBASE_APP_ID=your_firebase_app_id

# Email Service
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password

# Twilio (Optional)
TWILIO_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE=your_twilio_phone_number
```

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── page.js                 # Home page with chat assistant
│   ├── register/page.js        # Student registration page
│   ├── dashboard/page.js       # Analytics dashboard
│   ├── layout.js               # Root layout with navbar
│   └── api/
│       ├── chat/route.js       # AI chat endpoint
│       ├── register/route.js   # Student registration endpoint
│       └── notify/route.js     # Email notification endpoint
├── components/
│   ├── ChatBox.js              # AI chat component
│   ├── RegisterForm.js         # Registration form component
│   └── Navbar.js               # Navigation bar
└── lib/
    ├── firebase.js             # Firebase configuration
    └── gemini.js               # Gemini client setup
```

## Routes

| Route | Description |
|-------|-------------|
| `/` | AI Chat Assistant |
| `/register` | Student Registration Form |
| `/dashboard` | Analytics Dashboard |

## API Endpoints

### POST `/api/chat`
AI chat endpoint for answering questions, generating quizzes, and summarizing notes.

**Request Body:**
```json
{
  "message": "Your query or content",
  "mode": "answer|quiz|summary"
}
```

**Response:**
```json
{
  "success": true,
  "reply": "AI-generated response"
}
```

### POST `/api/register`
Register a new student and trigger welcome email.

**Request Body:**
```json
{
  "name": "Student Name",
  "email": "student@example.com",
  "phone": "1234567890",
  "subject": "Mathematics"
}
```

### POST `/api/notify`
Send AI-generated welcome email to new student.

## Features Detail

### Chat Assistant Modes

1. **Answer Questions** - Get detailed answers with low hallucination risk
2. **Generate Quiz** - Create 5 quiz questions with answers
3. **Summarize Notes** - Convert lengthy content into bullet points

### Hallucination Prevention

- Low temperature setting (0.4)
- Restrictive system prompts
- Context-aware responses
- Structured outputs
- Input validation

### Dashboard Metrics

- Total registered students
- Quiz requests count
- Notifications sent
- Recent activity feed

## Security Features

- API keys stored in environment variables
- Server-side OpenAI calls
- Input validation on all endpoints
- Firebase authentication ready
- Sensitive data hidden from frontend

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

## Future Enhancements

- [ ] Redis caching for performance
- [ ] Queue system using BullMQ
- [ ] Firebase Authentication
- [ ] WebSockets for real-time updates
- [ ] Docker containerization
- [ ] CI/CD with GitHub Actions
- [ ] Voice AI using Web Speech API
- [ ] Multilingual support (Hindi/English)
- [ ] AI-generated learning roadmaps
- [ ] Real-time analytics charts
- [ ] WhatsApp notifications via Twilio

## Troubleshooting

### OpenAI API Errors
- Verify API key is correct
- Check account has credits
- Ensure rate limits aren't exceeded

### Firebase Connection Issues
- Verify all Firebase config values
- Check Firestore database rules
- Ensure API key has proper permissions

### Email Not Sending
- Enable Gmail app password
- Add email to trusted senders
- Check SMTP credentials

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

MIT License

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ by EduGeeks Team
