# Quick Start Guide - EduGeeks AI Assistant

## 5-Minute Setup

### Step 1: Install Dependencies (Done ✓)
```bash
cd d:\Hiring Assignment\EduGeeks\edugeeks-ai-assistant
npm install  # Already completed
```

### Step 2: Configure Environment Variables

**Edit `.env.local`** with your credentials:

```env
# Essential - Must have for chat feature
GEMINI_API_KEY=your_actual_gemini_api_key

# Firebase - Required for registration
FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_AUTH_DOMAIN=yourproject.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789012
FIREBASE_APP_ID=1:123456789012:web:abcdef

# Email - Optional (for registration notifications)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

### Step 3: Get Your Keys

#### Gemini API Key
1. Visit https://aistudio.google.com/app/apikey
2. Create a new API key
3. Copy it to `GEMINI_API_KEY`

#### Firebase Credentials
1. Go https://console.firebase.google.com
2. Create new project
3. Enable Firestore Database
4. Go to Project Settings → Service Accounts
5. Copy web credentials

#### Gmail App Password
1. Enable 2FA on Gmail account
2. Visit https://myaccount.google.com/apppasswords
3. Generate 16-character password
4. Use as `EMAIL_PASS`

### Step 4: Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## What You Can Do Right Now

### 1. Chat Assistant Page (`/`)
- Click dropdown → Select mode (Answer/Quiz/Summary)
- Type question or content
- Get AI-powered response

**Example Queries**:
- `"Explain quantum physics"`
- Mode: `Answer`
- `"Create a quiz about World War 2"`
- Mode: `Quiz`
- `"Summarize Python basics"`
- Mode: `Summary`

### 2. Registration Page (`/register`)
- Fill in name, email, phone, subject
- Submit to save in Firestore
- Get welcome email (if Gmail configured)

### 3. Dashboard Page (`/dashboard`)
- View analytics cards
- See recent activity
- Monitor student metrics

---

## Project Files Location

```
📁 d:\Hiring Assignment\EduGeeks\edugeeks-ai-assistant\
├── 📄 README.md                    # Full documentation
├── 📄 DEPLOYMENT_GUIDE.md          # Deployment instructions
├── 📄 API_DOCUMENTATION.md         # API reference
├── 📄 .env.local                   # Your credentials (keep secret!)
├── 📄 .env.example                 # Template file
├── 📄 package.json                 # Dependencies
├── 📄 next.config.js               # Next.js config
├── 📁 src/
│   ├── 📁 app/
│   │   ├── 📄 page.js              # Home page (/)
│   │   ├── 📄 layout.js            # Root layout
│   │   ├── 📁 register/
│   │   │   └── 📄 page.js          # Registration page (/register)
│   │   ├── 📁 dashboard/
│   │   │   └── 📄 page.js          # Dashboard page (/dashboard)
│   │   └── 📁 api/
│   │       ├── 📁 chat/
│   │       │   └── 📄 route.js     # AI chat endpoint
│   │       ├── 📁 register/
│   │       │   └── 📄 route.js     # Registration endpoint
│   │       └── 📁 notify/
│   │           └── 📄 route.js     # Email notification endpoint
│   ├── 📁 components/
│   │   ├── 📄 ChatBox.js           # Chat component
│   │   ├── 📄 RegisterForm.js      # Registration form
│   │   ├── 📄 Navbar.js            # Navigation bar
│   │   └── 📄 DashboardCards.js    # Dashboard cards
│   └── 📁 lib/
│       ├── 📄 firebase.js          # Firebase config
│       └── 📄 gemini.js            # Gemini client
└── 📁 public/                      # Static files
```

---

## Common Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Check for errors/warnings
npm run lint

# Clean cache (if issues)
rm -r .next
npm run dev
```

---

## Troubleshooting

### Issue: "Cannot find module '@google/genai'"
**Solution**: 
```bash
npm install @google/genai
```

### Issue: "Firebase is not initialized"
**Solution**: 
- Check `.env.local` has all FIREBASE_* variables
- Verify Firebase project exists
- Enable Firestore Database

### Issue: "API returns 500 error"
**Solution**:
- Check browser console for errors
- Verify `.env.local` credentials are correct
- Check API key isn't expired

### Issue: Page shows blank
**Solution**:
```bash
rm -rf .next
npm run dev
```

---

## Next Steps

1. **Configure Services**:
   - [ ] Get OpenAI API key
   - [ ] Create Firebase project
   - [ ] Setup Gmail (optional)

2. **Test Features**:
   - [ ] Try chat on homepage
   - [ ] Register a student
   - [ ] Check dashboard

3. **Deploy** (optional):
   - [ ] Push to GitHub
   - [ ] Deploy to Vercel
   - [ ] Share with team

---

## Need Help?

- **API Issues**: See `API_DOCUMENTATION.md`
- **Deployment**: See `DEPLOYMENT_GUIDE.md`
- **Full Docs**: See `README.md`
- **Gemini Docs**: https://ai.google.dev/gemini-api/docs
- **Firebase Docs**: https://firebase.google.com/docs

---

## Project Features Summary

✅ **AI Chat** - Answer questions, generate quizzes, summarize content  
✅ **Student Registration** - Store student data in Firestore  
✅ **Email Notifications** - Send AI-generated welcome emails  
✅ **Analytics Dashboard** - View key metrics and statistics  
✅ **Responsive Design** - Works on desktop and mobile  
✅ **Production Ready** - Can be deployed to Vercel  

---

**Status**: ✅ All systems ready to go!

Start the dev server with `npm run dev` and visit http://localhost:3000
