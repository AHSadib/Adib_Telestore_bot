# 🚀 Vercel Deployment Guide

## ধাপে ধাপে Deploy করার নিয়ম

### 1️⃣ GitHub এ Upload করো

```bash
cd e:\KIro\telegram-drive

# Git initialize করো (যদি না করা থাকে)
git init

# সব files add করো
git add .

# Commit করো
git commit -m "Initial commit - Telegram Cloud Drive"

# GitHub repository create করো তারপর:
git remote add origin https://github.com/YOUR_USERNAME/telegram-drive.git
git branch -M main
git push -u origin main
```

### 2️⃣ Vercel এ Deploy করো

1. **Vercel এ যাও**: https://vercel.com
2. **Sign up/Login** করো (GitHub দিয়ে login করো)
3. **New Project** ক্লিক করো
4. তোমার **telegram-drive** repository select করো
5. **Environment Variables** add করো:
   - `BOT_TOKEN` = `9026459536:AAF_R_0TnMEu6N00HzFpGRONk4B3yb9V-eM`
   - `CHAT_ID` = `5007938006`
6. **Deploy** button এ ক্লিক করো

### 3️⃣ Domain Connect করো

Deploy হওয়ার পর:

1. Vercel dashboard এ **Settings** এ যাও
2. **Domains** section এ যাও
3. তোমার domain add করো (যেমন: `mydrive.com`)
4. Domain এর DNS settings এ যাও
5. Vercel এর দেওয়া DNS records add করো:
   - Type: `CNAME`
   - Name: `@` বা `www`
   - Value: `cname.vercel-dns.com`

### 4️⃣ Done! 🎉

তোমার app এখন live:
- Vercel URL: `https://your-app.vercel.app`
- তোমার Domain: `https://yourdomain.com`

---

## 📝 Important Notes

- **Bot Token** secure রাখো - Environment Variables এ add করেছ
- প্রতিবার code update করে push করলে automatically re-deploy হবে
- Domain propagation এ 24-48 ঘণ্টা লাগতে পারে

---

## 🔧 Local Test (Optional)

Local এ test করতে চাইলে:

```bash
npm install
npm start
```

Browser এ খোলো: http://localhost:3000

---

## 🆘 Problem হলে

- Vercel logs check করো: Dashboard > Deployments > Your deployment > Logs
- Environment variables ঠিক আছে কিনা check করো
- GitHub repository তে সব files আছে কিনা check করো

---

**Created by: Adib Hasan (@Theron_sky)**
