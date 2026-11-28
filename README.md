# EstateChain V2.2.1 — Premium Hackathon Edition

**Trust, built into every square foot.** A functional Avalanche Fuji testnet proof of concept for property document integrity, not an official ownership registry.

## Quick start (Windows)
Open PowerShell in the folder containing package.json. Use Node 24 LTS. Run `Copy-Item .env.example .env`, `npm ci`, `npm run build`, then `npm run dev`. Open the URL shown by Vite. See START-HERE.txt for the sequence.

## Architecture
```mermaid
flowchart LR
 A[Browser / React] --> B[Local SHA-256]
 B --> C[ethers / JSON-RPC]
 C --> D[Avalanche Fuji / Solidity registry]
 E[MetaMask] -->|Signed register or review| D
 D --> F[Public record and QR passport]
```
Contract: `0xB855A9b4Bf8B2A5A874FBAfA208CbDE59845c07a` on chain 43113. Original documents stay off-chain. Public metadata, fingerprint, submitter address, timestamp and review status are on-chain. Never register personal or confidential metadata. Authority review is final and does not establish legal title.

## Demonstration
- `/judge`: real local hashing and contract comparison of original/altered Onyx PDFs; no wallet required.
- `/marketplace`, `/property/EC-V22-ONYX-003`, `/compare`: fictional property metadata, saved favorites and comparison.
- `/dashboard`, `/verify`, `/passport/EC-V22-ONYX-003`: live registry, document check, public passport.
- `/admin`, `/register`: signed testnet transactions; do not change existing demo decisions or re-register duplicate IDs.
- `/pitch`: project overview and downloadable deck; `/ecosystem` and `/ai`: future concepts and simulations.

## Scope
EstateAI and EstateTransfer are Coming Soon. EstateGov is proposed, with no government connection. EstatePay and EstateBook simulate interactions only. EstateID is the existing MetaMask wallet connection, not verified identity. Potential business model: subscriptions and verification workflow services. No revenue claimed.

## Submission and deployment
See `submission/DEPLOY-AND-TEST.md`, `submission/Project-Overview.pdf`, and `public/pitch-deck.pdf` / `.pptx`. The deck includes earlier V2 test evidence, not a final V2.2 screenshot. Add the verified GitHub and production links to the submission after publishing. Keep repository visibility aligned with official rules. Do not redeploy the contract. Exclude secrets, local env, node_modules and dist. VITE_ values are public.

## Validation and known limitations
Earlier V2 core functions were tested by the user. V2.2 source checks are recorded in submission/VALIDATION.txt. The user passed the V2.2 Windows production build, registration, approval and Judge Mode matching/mismatching tests for EC-V22-ONYX-003. V2.2.1 TypeScript passed here; its Windows build, browser and live regression tests are pending. Optional licensed photography can be installed using scripts/Install-Property-Images.ps1; SVG fallbacks remain until JPGs are present. Recent event queries cover only the latest 2,001 blocks; older history may be found in the explorer. No official ownership certification, real payments, bookings, AI or government integration. Official hackathon requirements have not been supplied.
