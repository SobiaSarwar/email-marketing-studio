# Email Studio

This studio is for planning and writing email campaigns for a small business.

## Folders

- `brand/` - brand voice, logo notes, product details and anything that defines how the business sounds.
- `leads/` - contact lists and audience notes (use made-up or test data only).
- `campaigns/` - campaign plans, email sequences and finished email drafts.
- `notes/` - research, decisions and working notes, such as which skills we chose.

## Rules

- Write in plain English. Keep sentences short and avoid jargon.
- Never send email to real people. Drafts and test content only.
- Practice sends go only to `@example.com` and `@resend.dev` addresses, and Mailroom's guard decides: `.claude/hooks/send-guard.mjs` passes every Resend call to `mailroom guard` and blocks it unless Mailroom says yes.
- Every email saved under `campaigns/.../emails/` is checked by `mailroom check` the moment it is written. If Mailroom reports a problem, stop and ask me. Never go around the hook.
- Fixed rules are checked by Mailroom. Claude handles the judgment.
- Ask me before deleting anything.
- Save every email draft in `campaigns/<campaign-name>/emails/`. The email rules only load for files in an `emails/` folder.

## Brand voice

@brand/voice.md
