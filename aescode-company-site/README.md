# AesCode Astro site

Build the shared Company, Hackathon and Labs preview with Node.js 24.

```sh
npm ci
npm run build
npm run preview
```

The seven content routes share one header and footer. Company starts at `/`, AesCode X Nexus at `/hackathon`, and Labs at `/labs`.

Previews are non-indexable by default. Set `AES_ALLOW_INDEXING=true` only for an approved production release. Enable email actions using verified public destinations in `AES_HOSPITAL_EMAIL`, `AES_INVESTOR_EMAIL`, `AES_LABS_EMAIL`, `AES_HACKATHON_ORGANIZER_EMAIL` and `AES_HACKATHON_PARTNER_EMAIL`.

Hackathon registration starts in Announcement. An explicit `AES_HACKATHON_REGISTRATION_STATE=open` requires a supported Google Forms URL, organizer mailbox, eligibility, team size, deliverables, deadline and a rules URL. Missing or invalid inputs fall back to Paused. See `src/content/hackathon/registration.ts` for the configuration keys.

The repository's Vercel configuration builds this Astro project from the repository root. Automatic deployments from `main` are disabled during release review. Before a separately authorized deployment, verify the legacy migration, public contact destinations, custom domains, indexing and rollback.
