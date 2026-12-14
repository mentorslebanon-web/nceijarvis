# NceiLebanon

Next.js app for startups, funders and builders:
- **Home:** animated network view with sign-up and sign-in.
- **Accounts:** email and password, scrypt-hashed, signed httpOnly session cookie.
- **Digest:** each user follows up to 8 topics and gets a daily digest from Hacker News (cached per day). If `LLM_BASE_URL` is set, a short brief is written from the headlines only.
- **Matcher:** users publish listings (raising, funder, selling services, client, selling a repo, buyer). The server scores counterpart listings and users can send intro requests. Contact details are shared only with the person you request an intro from.
- **Chat, Catalogue, Planner, Commands:** the OpenJarvis tools from the earlier version.

## Deploy on Vercel
1. Push this folder to Git and import it at vercel.com/new.
2. In the project, open **Storage**, add a **Neon Postgres** database, and connect it. This sets `DATABASE_URL`.
3. Under **Settings, Environment Variables**, add `SESSION_SECRET` (run `openssl rand -hex 32`). Optionally add `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL`.
4. Deploy. Tables are created automatically on first use.

## Run locally
```
npm install
cp .env.example .env.local   # fill in DATABASE_URL and SESSION_SECRET
npm run dev
```

## Before you take real users
- **Legal:** connecting startups with investors may count as brokering securities in some countries. Charge flat fees, not a share of deals, and get a lawyer to review. Add terms and a privacy policy.
- **Trust:** add email verification, listing moderation and a report button. Selling code needs verification and escrow, which this app does not do.
- **Email:** the digest is web-only. Add a sender such as Resend and a Vercel Cron job to email it.
- **Scale:** login rate limiting is per server instance. Use a shared store such as Upstash Redis for production, and move schema creation into proper migrations.
- **Matching:** scoring is rule-based with keyword overlap. Embeddings (for example pgvector) would match by meaning.
- **Digest sources:** only Hacker News today. Reliable funding data needs paid sources whose licences you must check.

## Sample listings
Set `ADMIN_KEY` (16+ characters) in Vercel and redeploy. While signed in, open `/api/admin/seed?key=YOUR_KEY` to add 26 clearly labelled sample listings (all fictional). Open `/api/admin/seed?key=YOUR_KEY&action=remove` to delete them once you have real listings. Samples show a SAMPLE tag and cannot receive intros.
