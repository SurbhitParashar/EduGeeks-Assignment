# ⚡ Quick Deployment Checklist

## 🧹 Files to Delete (Before Pushing to Production)

Run these commands in your project root:

```bash
# Remove duplicate files
rm -r src/
rm next.config.js

# Remove development documentation (keep only essential files)
rm AGENTS.md
rm CLAUDE.md  
rm API_DOCUMENTATION.md
rm QUICKSTART.md
rm AUTOMATION_SETUP.md
```

After deletion, verify:
```bash
# Should show only these files (no src/, no extra .md files)
ls -la
```

---

## ✅ Verification Steps

### 1. Check `.gitignore` is correct
```bash
grep ".env" .gitignore
# Should output:
# .env
# .env.local
# .env.*.local
# .env.production.local
```

### 2. Verify no secrets in git
```bash
git status
# Should NOT show .env.local or any secrets
```

### 3. Build test
```bash
npm run build
# Should succeed without errors
```

### 4. Start production server
```bash
npm start
# Should start on http://localhost:3000
```

---

## 🔐 Environment Variables Checklist

Before deploying, ensure you have these 6 variables set in your platform:

```
✓ GEMINI_API_KEY
✓ EMAIL_USER
✓ EMAIL_PASS
✓ TWILIO_SID
✓ TWILIO_AUTH_TOKEN
✓ TWILIO_PHONE

Optional:
- NEXT_PUBLIC_FIREBASE_API_KEY
- NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
- NEXT_PUBLIC_FIREBASE_PROJECT_ID
- NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
- NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
- NEXT_PUBLIC_FIREBASE_APP_ID
```

---

## 🚀 Deployment Options

### **Easiest: Vercel (Recommended)**
```bash
# 1. Push to GitHub (make sure .env.local is in .gitignore)
git add .
git commit -m "Production deployment"
git push

# 2. Go to vercel.com → Import GitHub repo
# 3. Set environment variables in dashboard
# 4. Deploy!
```

### **Self-Hosted: Node/PM2**
```bash
npm run build
npm install -g pm2
pm2 start "npm start" --name edugeeks
pm2 save
```

### **Docker**
```bash
docker build -t edugeeks .
docker run -p 3000:3000 -e GEMINI_API_KEY=... edugeeks
```

---

## 📊 Post-Deployment Tests

After deploying, test these:

- [ ] Go to your-domain.com → Home page loads
- [ ] Chat assistant works → Ask a question
- [ ] Registration page works → Fill form
- [ ] Email notification received → Check inbox
- [ ] SMS/WhatsApp notification received → Check phone
- [ ] Check server logs for errors

---

## 🔒 Security Checklist

- [ ] `.env.local` is in `.gitignore`
- [ ] No API keys in code
- [ ] SSL/HTTPS enabled (automatic on Vercel)
- [ ] Security headers configured ✓
- [ ] Error tracking enabled (optional)
- [ ] Database backups configured (Firebase)

---

## 📈 Performance Monitoring

**After deployment, monitor:**
- API response times
- Error rates
- Success rate of notifications
- Database load

**Recommended tools:**
- Vercel Analytics (if using Vercel)
- Sentry (error tracking)
- New Relic (performance monitoring)

---

## ❌ Common Mistakes to Avoid

1. ❌ Committing `.env.local` to git
2. ❌ Keeping `/src` folder (unused duplicate code)
3. ❌ Keeping duplicate `next.config.js`
4. ❌ Using wrong phone number format for Twilio
5. ❌ Forgetting to enable 2FA for Gmail
6. ❌ Not testing email/SMS before deployment
7. ❌ Hardcoding URLs (use environment variables)

---

## 📞 Quick Help

**Email not sending in production?**
- Verify EMAIL_USER and EMAIL_PASS
- Check Gmail 2FA enabled
- Use App Password (not main password)

**Twilio SMS not working?**
- Check format: +1234567890
- Verify TWILIO_SID and TWILIO_AUTH_TOKEN
- Check account balance

**Need to rollback?**
- On Vercel: click "Rollback" in dashboard
- On GitHub: revert commit and push

---

## ✨ What's Been Done

✅ Code optimized for production (memory leak fixes)
✅ Security headers configured
✅ Environment variables documented
✅ All sensitive data secured
✅ Unused files identified
✅ Deployment guide created
✅ Build process tested

**Status: 🚀 READY FOR DEPLOYMENT**

