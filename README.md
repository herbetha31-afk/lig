# LIFE PLANNER — PWA (Web App + iPhone Web Push)

## 1. Quick Start (Server)
```bash
npm install
npm run generate-vapid
cp .env.example .env
# Paste VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, and GEMINI_API_KEY into .env
npm start
```

## 2. Deploy with HTTPS (Required for iPhone Web Push)
Deploy this folder to **Render**, **Railway**, **Fly.io**, or any Node.js host with automatic HTTPS.

## 3. Install on iPhone & Enable Background Notifications (iOS 16.4+)
1. Open your HTTPS URL in **Safari** on iPhone.
2. Tap **Share** → **Add to Home Screen**.
3. Open **LIFE PLANNER** from your iPhone Home Screen (not inside Safari).
4. Go to **Settings** → **Enable Push Notifications** → Allow, then tap **Send Test Notification**.

## 4. iOS PWA Limitations
- Web Push delivers real iOS notification banners even when the PWA is completely closed.
- Unlike native iOS apps (`AlarmKit`), an iOS PWA cannot bypass Silent/Focus Mode or ring continuously like a native alarm clock.
