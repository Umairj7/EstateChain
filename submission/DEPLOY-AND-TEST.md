# Local testing and publishing — deferred until you are ready

## 1. Local acceptance checks
- Confirm package.json is version 2.2.0. Copy .env.example to .env, npm ci, npm run build, npm run dev.
- Home: verify introduction, navigation, both themes and mobile layout. Check /pitch downloads both deck formats.
- Judge Mode: original Onyx should match; modified should mismatch; actual hash values should differ. Network errors must not report match.
- Dashboard: expected last known counts 4 total / 2 approved / 1 pending / 1 rejected; refresh for current values.
- Marketplace: search, filters, favorites persist after refresh, comparison and details; all six PDFs open.
- Passport: print, copy link, QR, explorer. Public QR is tested only after deployment.
- MetaMask: connect Fuji chain 43113, confirm reviewer identity. Do not review existing pending Skyline unless deliberately changing the demo; use a fresh fictional ID only if a new write test is needed. Approval/rejection irreversible. No real money.
- EstatePay and EstateBook: simulation only; no wallet transaction or booking. EstateAI and transfer remain placeholders.
- RPC fallback: temporarily use an invalid primary RPC in local .env, restart Vite and test public reads; restore .env afterward. If all endpoints fail, show unavailable, not zero records or fabricated success.

## 2. GitHub (after local checks)
Open PowerShell at the project root. Run `git init`, `git add .`, `git status` and inspect staged files for secrets, then `git commit -m "EstateChain V2.2 hackathon edition"` and `git branch -M main`. Create an empty GitHub repository with the required visibility. Copy its real URL, run `git remote add origin YOUR_ACTUAL_REPOSITORY_URL` and `git push -u origin main`. Do not literally use the placeholder URL. GitHub login and access are user actions.

## 3. Vercel (after local checks)
Use the existing Vercel project if desired; `npx vercel login`, `npx vercel link` and select the intended project. Check the production environment values in Vercel settings against .env.example. First deploy a preview with `npx vercel`; test it before `npx vercel --prod`. Confirm intended project and public URL before production. Do not overwrite V1 until the preview is verified. Check direct SPA URLs, PDFs and QR on another phone. Save a source backup. Never put secrets into VITE_ variables.

## 4. Submission
Confirm the official rules, deadlines, required repository visibility and attachments. Update the submission with actual verified production and repository URLs and final screenshots if required. Upload the deck and short overview only as needed. Submit yourself. No judge rehearsal, script or video at this stage.
