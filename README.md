# Nena Anonymous Messages

Simple static website for collecting anonymous messages. This project is currently just a single HTML page with Tailwind CSS and some interactivity.

## Development

```bash
npm install    # install serve/live-server globally or via npx
npm run dev    # start a live server on http://localhost:3000
``` 

## Deployment

The site is static, so you can host it on any static hosting provider (GitHub Pages, Netlify, Vercel, etc.). Just deploy the contents of the repository as-is.

### Sending messages
Visitors who click the unique link (generated on the home page) will land on `send.html`, where they can type up to 70 words and submit. Messages are stored in the browser's `localStorage` and appear in Nena's inbox on the home page. This simulates an anonymous messaging workflow without a backend.
