# Success Tutoring — Unified Portal (Feedback + Print)

This is a single Next.js app that combines:
- **Feedback** (email parents using templates + CSV curriculum)
- **Print** (browse local catalog via proxy, print single or whole topic)

Mobile-friendly, dark/light mode, password-protected login, tutor + campus selection, and logging to a Google Sheet (Apps Script).

---

## Prerequisites
- Node.js **18.17+**
- A running local Print Service on the Mac (your existing `/Library/TutoringPrints/server.js`), exposed via **ngrok**.
- Google Sheets **Published as CSV** for Contacts and Curriculum.
- Gmail App Password for sending Feedback emails (or SMTP alternative).

---

## Quick Start (Local)

```bash
cp .env.local.example .env.local
# Fill in values in .env.local

npm install
PORT=3000 npm run dev
# open http://localhost:3000
```

---

## Deploy to Vercel

```bash
# from this folder
npx vercel link
# select/create your project, e.g. success-portal

# Add env vars (production + preview)
npx vercel env add NEXT_PUBLIC_CONTACTS_CSV_URL production
npx vercel env add NEXT_PUBLIC_CURRICULUM_CSV_URL production
npx vercel env add NEXT_PUBLIC_SHEET_REFRESH_MS production
npx vercel env add NEXT_PUBLIC_CAMPUS_NAME production
npx vercel env add NEXT_PUBLIC_CAMPUS_LOGO_URL production
npx vercel env add NEXT_PUBLIC_CAMPUSES_JSON production
npx vercel env add TUTOR_PASSWORD production
npx vercel env add MAIL_USER production
npx vercel env add MAIL_PASS production
npx vercel env add REPLY_TO production
npx vercel env add PRINT_API_URL production
npx vercel env add PRINT_API_TOKEN production
npx vercel env add PRINT_PROXY_TIMEOUT_MS production
npx vercel env add PRINT_LOG_WEBHOOK_URL production

# repeat for preview if desired
# then deploy
npx vercel --prod
```

> Your Mac startup script should update `PRINT_API_URL` whenever ngrok restarts and then redeploy Vercel. Update the script's `PROJECT` variable to your new Vercel project name.

---

## Pages & API

- `pages/index.tsx` – Hub menu
- `pages/login.tsx` – Tutor login (password + campus + tutor)
- `pages/feedback/index.tsx` – Feedback flow (Contacts/Curriculum CSVs)
- `pages/print/index.tsx` – Print flow (student search + year/subject/topic)
- `pages/api/print-proxy.ts` – Proxies to local Print Service with token
- `pages/api/send-feedback.ts` – Sends email via Gmail SMTP
- `pages/api/log-print.ts` – Logs print/feedback to Apps Script
- `middleware.ts` – Protects routes (redirects to /login)

---

## Notes

- **Contacts page is removed**; tutors cannot edit contacts in the app. Contacts come from the CSV only.
- Printing **does not** show the tutor on the bottom of the print job; tutor is captured via login and sent to logs only.
- The Print page student selector is a searchable datalist at the top.
- CSV parsing uses **papaparse** for robust handling of commas/quotes.
- Dark/Light mode toggle is in the top bar and is persisted locally.
