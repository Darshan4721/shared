# SHARE downloads

A single-page release site for distributing signed and checksummed SHARE releases. The APK and Windows installer are stored under `public/releases` and are served directly as static files. The site does not need an API, login, database, environment variables, or a separate file host. This keeps the download URLs stable, avoids platform-specific client redirects, and lets Vercel serve installer files from its static assets.

## Deploy to Vercel

1. Push the `share-downloads` folder to your Git repository.
2. In Vercel, import that repository and set **Root Directory** to `share-downloads`.
3. Leave the framework set to **Next.js**, build command to `npm run build`, and output settings at their defaults. Vercel detects the included project configuration.
4. Deploy. The platform download buttons work at the root domain and carry the original installer file names.

When issuing a new release, copy the updated installers into `public/releases`, change the release versions, sizes, file names, and direct links in `app/page.tsx`, and deploy again. Release checksum and build provenance live in the original engine project. The current page shows Android 0.11.0 and Windows 0.4.0 from the SHARE 0.11.0 release.

The current APK and EXE are embedded in `public/releases` so this project can deploy without an external service. Remove binaries from Git LFS unless Vercel LFS bandwidth and retrieval behavior have been explicitly configured for the project.
