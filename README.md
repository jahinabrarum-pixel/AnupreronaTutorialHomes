# Anuprerona Tutorial Homes (অনুপ্রেরণা টিউটোরিয়াল হোমস)

A complete dynamic educational institution website with a Firebase-backed Admin Dashboard for **Anuprerona Tutorial Homes**, Comilla, Bangladesh.

## Architecture
- **Frontend**: React 19 + Vite + TypeScript + Tailwind CSS v4 + React Router + Lucide Icons
- **Typography**: `Hind Siliguri` (Bengali) and `Poppins` (English)
- **Backend**: Firebase Authentication, Cloud Firestore, Firebase Storage, and hardened Security Rules
- **Routes**:
  - Public: `/`, `/about`, `/classes`, `/teachers`, `/routine`, `/results`, `/notices`, `/materials`, `/gallery`, `/admission`, `/contact`, `/faq`, and custom `404`
  - Admin Dashboard: `/admin/login`, `/admin`, `/admin/pages`, `/admin/homepage`, `/admin/about`, `/admin/classes`, `/admin/teachers`, `/admin/routine`, `/admin/exams`, `/admin/results`, `/admin/notices`, `/admin/materials`, `/admin/gallery`, `/admin/testimonials`, `/admin/inquiries`, `/admin/messages`, `/admin/faq`, `/admin/settings`, `/admin/profile`

## Firebase Setup & Deployment Guide
1. **Provisioned Config**: Connection credentials are stored in `firebase-applet-config.json` (using the explicit `firestoreDatabaseId`).
2. **Authentication**:
   - Google Sign-In is pre-configured for the Admin Dashboard.
   - To also allow Email/Password login for admins: open **Firebase Console → Authentication → Sign-in method**, enable **Email/Password**, and create your admin user manually under **Users**. (Public admin registration is intentionally disabled.)
3. **Authorizing Admins**:
   - The primary owner email (`abrarjahin702@gmail.com` with verified email) is authorized in `firestore.rules`.
   - Additional admins can be authorized from **Admin Dashboard → Admin Profile** or directly in Firestore by creating `/admins/{USER_UID}` with `{ email, displayName, role: "admin", createdAt }`.
4. **Firebase Storage Rules**:
   - Upload/replace/delete operations use Firebase Storage folders (`/logo`, `/teachers`, `/classes`, `/gallery`, `/study-materials`, `/notices`, `/routine`, `/results`, `/testimonials`, `/about`).
   - Deploy `storage.rules` in Firebase Console or via Firebase CLI:
     ```bash
     firebase deploy --only storage
     ```
5. **Security Rules & Indexes**:
   - Firestore rules (`firestore.rules`) are deployed automatically inside AI Studio.
   - Please review and test rules in Firebase Console before sharing broadly.
   - Deploy composite indexes if needed:
     ```bash
     firebase deploy --only firestore:indexes
     ```
6. **Optional Cloud Functions & App Check**:
   - For server-side rate limiting, spam protection, or automated notifications on `admissionInquiries` and `contactMessages`, enable Firebase Blaze billing, add Cloud Functions (`functions/index.js`), and enable **Firebase App Check** (reCAPTCHA v3 / Enterprise) in the Firebase Console.
7. **Build & Test**:
   - Run unit tests: `npx --yes tsx --test src/utils/validation.test.ts`
   - Build production bundle: `npm run build`
   - Deploy to Firebase Hosting: `firebase deploy --only hosting`
