# Nena Anonymous Messages - Backend Upgrade TODO

## Status: 🚀 In Progress

### 1. [✅] Update package.json
- Added "type": "module", vercel scripts, node 18.
**Done (overwritten for accuracy)**

### 2. [✅] Create api/messages.js (serverless)
- POST /api/messages?token=ABC {text}: append message.
- GET /api/messages?token=ABC&passcode=XYZ: return messages if match.
- POST /api/set-passcode?token=ABC {passcode}.
- File storage: ./api/data/${token}.json.
**Done**

### 3. [✅] Update vercel.json
- Added functions config, rewrites for API + static SPA.
**Done**

### 4. [✅] Edit index.html
- API integration for messages, passcode.
**Done**

### 5. [✅] Edit send.html
- POST to API, removed localStorage.
**Done**

### 6. [✅] Update README.md
- Added full docs.
**Done**

### 7. [ ] Test locally
- npm i
- vercel dev
- Test link sharing (incognito).

### 8. [✅] Deploy to Vercel
- vercel --prod

**Next step: Update package.json**

