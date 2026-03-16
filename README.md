# Nena - Anonymous Messages (Fullstack Edition)

Educational anonymous messaging app. Admin (Nena) generates unique token links to share (Instagram bio, etc.). Users send anon messages via link. Admin views in passcode-protected inbox.

## Features
- Unique per-admin links (token).
- Anonymous message send (70 word limit).
- Admin passcode protection.
- Persistent storage (serverless).
- Beautiful Tailwind UI.

## Local Development
1. `npm install` (no deps)
2. `npm run dev` (runs `vercel dev` - opens http://localhost:3000)
3. Admin:
   - Visit /
   - Settings → Set passcode
   - Copy share link
   - Test send in incognito: /send.html?token=...
   - Inbox → see messages (refresh/poll)
4. Deploy: `npm run preview` or `vercel --prod`

## Deploy to Vercel
```
vercel login
vercel --prod
```
Gets your-domain.vercel.app. Share /send.html?token=... links.

## Architecture
- **Frontend**: index.html (admin dashboard), send.html (sender).
- **Backend**: /api/messages.js (Vercel serverless) - POST msg/set-passcode, GET messages (auth passcode).
- **Storage**: File-based `./api/data/${token}.json` (Vercel cold start ok for edu).

## Test Flow
1. New admin → Settings → passcode "123"
2. Home → copy link "https://your-app.vercel.app/send.html?token=AbC123..."
3. Incognito → link → send "Hello!"
4. Admin → Inbox → see "Hello!" with timestamp.

Ready for educative use!


