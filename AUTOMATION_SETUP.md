# Part 2: Automation Workflow Setup Guide

## What the Registration Flow Does Now

When a new student registers on `/register`, the system automatically:

1. **Student Data Saved** → Firebase stores: name, email, phone, subject
2. **AI Welcome Message Generated** → Gemini API creates personalized welcome message
3. **Email Sent** → Nodemailer sends beautiful HTML email with welcome message
4. **WhatsApp Sent** → Twilio sends WhatsApp message with welcome text

```
Student Registration Form
         ↓
  [Save to Firebase]
         ↓
  [Generate AI Message]
         ↓
  ┌─────┴─────┐
  ↓           ↓
Email     WhatsApp
```

---

## Setup Instructions

### 1️⃣ **Email Notifications Setup (Gmail)**

**Step 1: Enable 2-Factor Authentication**
- Go to: https://myaccount.google.com/security
- Enable 2-Step Verification

**Step 2: Create App Password**
- Go to: https://myaccount.google.com/apppasswords
- Select "Mail" and "Windows Computer" (or your device)
- Google will generate a 16-character password
- Copy it

**Step 3: Update `.env.local`**
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=xyzxyzxyzxyzxyzx
```

**Test it:** Register at `/register` → Check your email inbox

---

### 2️⃣ **WhatsApp Notifications Setup (Twilio)**

**Step 1: Create Twilio Account**
- Go to: https://www.twilio.com/console
- Sign up (free trial includes $15 credit)

**Step 2: Get Credentials**
- Dashboard → Copy **Account SID**
- Dashboard → Copy **Auth Token**
- Phone Numbers → Copy your **Twilio WhatsApp number**

**Step 3: Update `.env.local`**
```
TWILIO_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE=+1234567890
```

**Step 4: Test WhatsApp Integration**
- Go to: https://www.twilio.com/console/sms/whatsapp/senders
- Send test message to your number
- Then register a student and should receive WhatsApp

---

### 3️⃣ **API Endpoints Reference**

#### Registration Endpoint
```
POST /api/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Mathematics"
}
```

**Response:**
```json
{
  "success": true,
  "id": "firebase_doc_id"
}
```

#### Notification Endpoint (Auto-called)
```
POST /api/notify
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Mathematics"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration notifications sent",
  "notifications": {
    "email": true,
    "whatsapp": true,
    "errors": []
  },
  "aiMessage": "Generated welcome message here..."
}
```

---

## Files Modified/Created

| File | Changes |
|------|---------|
| `/app/api/notify/route.ts` | ✅ Enhanced with Twilio WhatsApp + Email |
| `/app/register/page.tsx` | ✓ Already configured (no changes) |
| `/app/api/register/route.ts` | ✓ Already configured (no changes) |
| `.env.local` | ✅ Updated with new instructions |

---

## Troubleshooting

### Email Not Sending?
- [ ] Check EMAIL_USER and EMAIL_PASS in `.env.local`
- [ ] Verify 2FA is enabled on Gmail
- [ ] Verify App Password (not regular password)
- [ ] Check server logs: `npm run dev`

### WhatsApp Not Sending?
- [ ] Check TWILIO_SID and TWILIO_AUTH_TOKEN
- [ ] Ensure phone number includes country code: `+1234567890`
- [ ] Verify Twilio WhatsApp Sandbox is active
- [ ] Check server logs for Twilio errors

### AI Message Not Generated?
- [ ] Verify GEMINI_API_KEY is valid
- [ ] Check `/api/chat` works (Part 1 test)

---

## Next Steps

✅ **Done:**
- Part 1: AI Chat Assistant (working)
- Part 2: Registration + Email + WhatsApp workflow (code ready)

📋 **You need to:**
1. Add Gmail App Password to `.env.local`
2. Add Twilio credentials to `.env.local`
3. Test registration at `/register`
4. Verify email and WhatsApp notifications

🚀 **Future Enhancements:**
- SMS notifications (Twilio SMS)
- Slack notifications
- Webhook to external systems
- Schedule reminder messages
- Multi-language support

