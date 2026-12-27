# Security Specification — Anuprerona Tutorial Homes

## 1. Data Invariants
1. **Default Deny**: Unmatched Firestore paths are denied for both reads and writes.
2. **Public Content Isolation**: Public visitors can read only singleton config documents (`siteSettings/main`, `homepage/main`, `about/main`) and documents where `published == true` across `classes`, `teachers`, `routines`, `exams`, `results`, `notices`, `studyMaterials`, `gallery`, `testimonials`, and `faqs`.
3. **Private Record Protection**: `admissionInquiries`, `contactMessages`, `admins`, and `activityLogs` are never publicly readable or listable. Only verified administrators can read, update, or delete them.
4. **No Self-Assigned Admin Role**: Ordinary authenticated users cannot write to `/admins/{uid}` or promote themselves. Admin status requires either a verified email matching the bootstrapped project owner (`abrarjahin702@gmail.com` with `email_verified == true`) or an existing document at `/admins/{request.auth.uid}`.
5. **Strict Creation Rules for Public Forms**: Visitors can submit `admissionInquiries` (forced `status == 'pending'`) and `contactMessages` (forced `status == 'unread'`) with strict field allowlists, max string lengths, and server timestamp checks (`request.time`). They cannot read back or modify submitted records.
6. **Student Privacy**: No public student roll-number lookup or personal result collection exists. Only explicitly approved public result documents (`results`) with `published == true` are readable publicly.

## 2. Adversarial "Dirty Dozen" Payloads Blocked by Rules
1. Unauthenticated `list` on `/admissionInquiries` -> `PERMISSION_DENIED`.
2. Unauthenticated `list` on `/contactMessages` -> `PERMISSION_DENIED`.
3. Unauthenticated `get` on unpublished `/notices/{id}` (`published: false`) -> `PERMISSION_DENIED`.
4. Unauthenticated `create` on `/classes/{id}` -> `PERMISSION_DENIED`.
5. Authenticated non-admin `create` on `/admins/{ownUid}` with `{ role: "admin" }` -> `PERMISSION_DENIED`.
6. Spoofed admin email with `email_verified: false` attempting `write` on `/siteSettings/main` -> `PERMISSION_DENIED`.
7. Public `create` on `/admissionInquiries/{id}` with forged `status: "completed"` -> `PERMISSION_DENIED`.
8. Public `create` on `/admissionInquiries/{id}` with extra shadow field `{ isAdmin: true }` -> `PERMISSION_DENIED`.
9. Public `create` on `/contactMessages/{id}` with forged client `createdAt` timestamp != `request.time` -> `PERMISSION_DENIED`.
10. Public `create` on `/contactMessages/{id}` with 10KB `message` exceeding 2000 chars -> `PERMISSION_DENIED`.
11. Invalid document ID containing special characters or >128 chars on `get`/`create` -> `PERMISSION_DENIED`.
12. Authenticated non-admin `delete` on `/notices/{id}` -> `PERMISSION_DENIED`.
