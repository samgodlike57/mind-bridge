# MindBridge

Build a calming, anonymous-first web companion for daily mental-health check-ins and doctor-ready summaries. It supports self-reflection and organizing observations; it does not diagnose or prescribe. The user chose separate conversations, email-and-password accounts, an optional synced profile, and protected per-account cloud storage rather than device-only decryption. The minimum target age is 7; young people author their own entries, which remain private by default and are shared only at their choice.

## Build sequence

1. Scaffold the web app and establish the visual system: soft sage, muted teal, warm off-white, dark mode, calm typography, reduced-motion support, and a persistent non-diagnostic disclaimer.
2. Build the anonymous-first experience with separate conversations, each addressable by its own app URL. Keep anonymous threads, mood logs, and profile memories in browser storage only. Require guardian consent before under-18 use; this means minors cannot enter instantly anonymously until an adult verifies consent. After consent, keep their chat and journal content young-person-authored and private by default, and let them choose what to share. Add a visible “Panic Wipe” action that clears all MindBridge browser data after confirmation.
3. Add optional email/password accounts and the synced profile the user requested. Use per-user access controls for account records. Add explicit migration of anonymous conversations, mood logs, and memory into the signed-in account; provide individual memory edits/deletes and account deletion. Keep guardian-consent evidence separate from journal content and do not give caregivers automatic read access.
4. Add daily check-ins: 1–5 mood, optional sleep and event notes, gentle follow-up prompts, and trend views across mood/sleep entries. Keep the memory drawer transparent about what is saved and allow every saved fact to be edited or removed.
5. Add the supportive AI conversation in English and casual Hinglish. Preserve each thread's full history and restore it from its URL; use the recent 10–15 messages as the short-term window and inject the user's editable structured memory. Keep model calls server-side and stream responses into the chat.
6. Add Green / Yellow / Red support guidance. Present screening-like patterns as observations only, never validated diagnoses or scores. Use conservative crisis escalation with always-visible help access, clear next steps, and verified Indian support contacts. Make language age-appropriate for users 7+, require guardian-consent safeguards for minors, keep crisis resources visible regardless of sharing settings, and do not present KIRAN as active until its conflicting status is resolved.
7. Add a doctor-ready PDF report generated from the current browser or account data, including mood/sleep timeline, reported triggers and duration, non-diagnostic observation notes, and questions for a licensed psychiatrist. Keep the report explicitly non-diagnostic and avoid medication recommendations.
8. Add clearly labeled synthetic demo data for previewing the dashboard and PDF without mixing it with real entries.
9. Verify the app end-to-end: multiple conversation URLs and reloads, anonymous storage and Panic Wipe, account migration and deletion, per-user record isolation, profile-fact controls, crisis-card behavior, and a real non-empty PDF download.

## Technical details

- Use the web-app scaffold supported by this project and TypeScript.
- Enable Lovable Cloud for account-owned data. Use email/password authentication, a `profiles` row created at signup, owner-only access policies, and server-validated ownership. Account data may be processed by the service for sync and reports; do not describe it as end-to-end encrypted. Keep anonymous data out of Cloud until the user signs in and explicitly migrates it.
- Suggested records: `profiles` (optional alias/preferences and editable structured memory), `threads`, `messages`, and `mood_logs`; all account records are scoped to the signed-in owner. Keep a separate guest path in browser storage.
- Keep chat completion, memory extraction, and any triage inference behind server execution. Follow the Lovable AI Gateway SDK and current workspace default model. Do not log user chat or profile data.
- Prefer browser-generated PDF output so anonymous data stays on-device; verify the downloaded file and visually inspect its pages.
- Describe cloud storage as protected per-account access. Do not claim end-to-end encryption or specific at-rest protections unless platform documentation substantiates them.
- Treat under-18 consent as a launch requirement. The DPDP Act defines a child as a person under 18, and MeitY's commencement notification schedules the child-data provisions after an 18-month phase; obtain current legal review before launch ([Act](https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf), [commencement notice](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf)).
- Preserve young-person authorship and private-by-default entries. Do not imply that a crisis message automatically alerts a caregiver unless a real, tested escalation path exists.
- Keep guardian-consent evidence separate from a minor's journal content. The consent mechanism and privacy notice need legal review before launch.
- Before finalizing crisis contacts, use source-verified numbers. Tele-MANAS 14416 and Vandrevala +91 9999 666 555 were confirmed; KIRAN's status conflicts across government sources.

