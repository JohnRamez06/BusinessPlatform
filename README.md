# ProfileHub

A digital business profile platform — think "digital business card meets mini
website builder" for small businesses. Business owners sign up, build a
profile (logo, services, contact info, socials), and share a public page and
QR code with customers.

## Tech stack

- **Frontend:** Next.js 14 (App Router), React, Tailwind CSS
- **Backend:** Next.js Route Handlers / server components (no separate Express server)
- **Auth & Database:** Firebase Auth (email/password) + Firestore
- **File storage:** Firebase Storage (logo/cover images)
- **Deployment target:** Vercel

## Folder structure

```
/app
  /page.tsx                  Landing page
  /signup, /login            Auth pages
  /dashboard                 Protected business dashboard
  /dashboard/editor          Protected profile editor
  /biz/[username]            Public profile page (no auth)
  /admin                     Protected admin panel (single admin email)
/components                  Shared React components
/lib                         Firebase client, auth context, data access, types
/scripts/seed.ts             Seeds a demo business at /biz/demo
/public                      Static assets
firestore.rules              Firestore security rules
storage.rules                Firebase Storage security rules
```

## 1. Create a Firebase project

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Add a **Web App** (</> icon) to the project — this gives you the config keys used below.
3. Enable **Authentication → Sign-in method → Email/Password**.
4. Enable **Firestore Database** (start in production mode — the rules in `firestore.rules` handle access control).
5. Enable **Storage**.
6. (Optional but recommended) Deploy the included security rules with the Firebase CLI:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase use --add        # select your project
   firebase deploy --only firestore:rules,storage:rules
   ```
   If you skip this, copy the contents of `firestore.rules` and `storage.rules`
   into the Console's Rules editors manually.

## 2. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in the Firebase web config values from Firebase Console → Project
Settings → General → Your apps, plus:

- `NEXT_PUBLIC_ADMIN_EMAIL` — the email address (of a real signed-up user) allowed to view `/admin`.
- `NEXT_PUBLIC_APP_URL` — `http://localhost:3000` for local dev.

## 3. Install dependencies and seed demo data

```bash
npm install
npm run seed     # creates a demo@profilehub.app account and a business at /biz/demo
```

## 4. Run the dev server

```bash
npm run dev
```

Visit:

- `http://localhost:3000` — landing page
- `http://localhost:3000/biz/demo` — seeded demo public profile (works immediately)
- `http://localhost:3000/signup` — create your own account
- `http://localhost:3000/dashboard` — dashboard (after login)
- `http://localhost:3000/admin` — sign up/log in with the email you set as `NEXT_PUBLIC_ADMIN_EMAIL` to view it

## How access control works

Rather than a separate admin backend, this MVP relies on **Firestore/Storage
security rules** plus a client-side email check:

- Anyone can *read* business profile documents and images (needed for public
  `/biz/[username]` pages) — only the signed-in owner (`request.auth.uid == uid`)
  can write to their own document/files.
- `/admin` is gated client-side by comparing the signed-in user's email
  against `NEXT_PUBLIC_ADMIN_EMAIL`. For a production app with sensitive
  admin data, you'd add server-side verification (e.g. Firebase Admin SDK
  with custom claims) — this MVP keeps it simple since all business data is
  already public by design.

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import it into [Vercel](https://vercel.com/new).
3. Add the same environment variables from `.env.local` to the Vercel project settings.
4. Add your Vercel deployment URL to Firebase Console → Authentication →
   Settings → **Authorized domains**.
5. Deploy.

## Known issues / notes

- `npm audit` may report 1–2 moderate/high advisories in Next 14's bundled
  `postcss`/`undici` transitive dependencies. Fixing them requires a Next 15/16
  upgrade, which is a breaking change out of scope for this Next.js 14 MVP —
  upgrade when you're ready to move off Next 14.
- Image uploads are capped at 5MB and must be an image MIME type (enforced in
  `storage.rules`).
- The QR code is generated client-side via the `qrcode` package and
  downloadable as a PNG from the dashboard.
