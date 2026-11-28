# Security Specification — Lh words stream

## Data Invariants

1. **Strict Ownership Isolation**: Every document in `/users/{userId}` belongs exclusively to the authenticated, email-verified user whose `request.auth.uid == userId`. No user can read, list, create, update, or delete another user's profile.
2. **No Blanket Collection Listing**: Listing `/users` is strictly denied (`allow list: if false;`) to prevent user enumeration or scraping.
3. **Immutable Identity & Creation Timestamp**: On updates, `uid` and `createdAt` must never change (`incoming().uid == existing().uid` and `incoming().createdAt == existing().createdAt`).
4. **Server-Enforced Temporal Integrity**: `createdAt == request.time` on document creation; `updatedAt == request.time` on both creation and update.
5. **Strict Key & Volumetric Bounds**: No shadow fields allowed (`hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update). Every string is bounded by `.size()` matching `firebase-blueprint.json`, enums are allowlisted, and numbers are bounded to valid ranges.

## The "Dirty Dozen" Malicious Payloads (All Must Return PERMISSION_DENIED)

1. **Unauthenticated Read**: `GET /users/user_a` without `request.auth`.
2. **Cross-User Read**: `GET /users/user_b` while signed in as `user_a`.
3. **Collection Scrape**: `LIST /users` while signed in as `user_a`.
4. **Unverified Email Write**: `CREATE /users/user_a` where `request.auth.token.email_verified == false`.
5. **Identity Spoofing on Create**: `CREATE /users/user_a` with `{ "uid": "user_b", ... }`.
6. **Shadow Field Injection (Create)**: `CREATE /users/user_a` including an undeclared field `{ "isAdmin": true }`.
7. **Shadow Field Injection (Update)**: `UPDATE /users/user_a` adding `{ "role": "superadmin" }`.
8. **Immutable Field Tampering**: `UPDATE /users/user_a` modifying `createdAt` or `uid`.
9. **Client Timestamp Forgery**: `UPDATE /users/user_a` setting `updatedAt` to a past timestamp instead of `request.time`.
10. **String Resource Poisoning**: `UPDATE /users/user_a` with `footerName` exceeding 40 chars (e.g., 10KB string).
11. **Invalid Enum Injection**: `UPDATE /users/user_a` setting `themePreset: "malicious_script"` or `languageMode: "klingon"`.
12. **Out-of-Bounds / Type Poisoning**: `UPDATE /users/user_a` setting `gems: -9999` or `currentLevel: "999"` or `bgDimness: 5.0`.
