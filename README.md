# Ndamz Intelligence — website starter

This is a deployable Next.js website prototype for the Ndamz Intelligence workspace.

## Run locally
1. Install Node.js 20 or newer.
2. In this folder run `npm install`
3. Run `npm run dev`
4. Open http://localhost:3000

## Deploy independently
1. Create a GitHub repository and upload this project.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository and deploy.
4. Vercel will provide a public URL (for example, `your-project.vercel.app`).

## Important current limitations
- This is the front-end prototype. It does not yet have a production database, user authentication, social account OAuth, or live social data sync.
- The Connect buttons are placeholders. Do not enter platform passwords into this prototype.
- The dashboard's sample seasonal signals are research hypotheses, not verified live trends.
- Before launch, configure Supabase and official Meta/TikTok developer integrations. Platform permissions, app review, and API availability determine what data can be collected.
- Use environment variables for all secrets. Never commit API keys or access tokens to GitHub.

## Recommended next implementation
1. Supabase project, private authentication and database schema.
2. Meta OAuth for Instagram Creator and Facebook Page.
3. TikTok developer app and approved Display API scopes.
4. Daily scheduled sync, source freshness indicators and metric provenance.
5. Public conversation research sources and evidence-backed insight workflow.
