# Hoster.by hosting and CI/CD research

Status: **research only** — no migration and no pipeline change is proposed by this note.  
Checked: 2026-12-24 by desk research against hoster.by public pages and a throwaway static-export build of this repository.

Prices come from hoster.by's public price list No. 22-26, effective 17.12.2026, and are quoted without VAT. Re-check them before ordering.

## Verdict

- **VPS / cloud server — yes.** It can run the site unchanged: Node.js 24, the Next.js server, `next start` behind nginx, with a systemd (or PM2) service. This is the safe option if the site must be hosted in Belarus.
- **Shared Unix hosting — yes, but as a static site, not as the current Node deployment.** The current build needs a Node process for locale routing, response headers and image optimisation. Shared cPanel hosting lists Node.js support (third-party listings and user projects; hoster.by itself markets PHP/MySQL), but the available Node version, process model and limits for a Next.js server are not documented clearly enough to assume it works. Ask support before ordering, or use the static-export route below.
- **CI/CD — not supplied as a product.** Hoster.by sells hosting, VPS/cloud, server administration and paid DevOps accompaniment (CI/CD management, containers, monitoring). It is not a Git-driven platform with previews and instant rollbacks like Vercel. The pipeline remains yours: GitHub Actions builds and checks, then deploys over SSH/SFTP/FTP.
- **Recommendation — stay on Vercel for now.** If the goal is a `.by` address and mail, register those at hoster.by and point DNS to Vercel; the existing push-to-`main` pipeline, previews and rollback keep working. Move the hosting only if local hosting or cost is an explicit requirement.

## What the current site needs

All pages are pre-rendered, and there is no API, database, cookie, server storage or runtime secret. That makes the site a good candidate for static hosting, but the current deployment is still a Node.js server:

- `src/proxy.ts` uses next-intl middleware to redirect `/` by `Accept-Language` and enforce locale prefixes.
- `next.config.ts` sets security headers through `headers()` and cache headers for `/fonts` and `/og`.
- `next/image` uses the default optimiser in five components.
- `src/lib/site.ts` falls back to `https://digital-belarus.vercel.app` unless `NEXT_PUBLIC_SITE_URL` (or a Vercel variable) is set at build time. A hoster.by deployment must set that variable, otherwise canonical/hreflang/sitemap/JSON-LD point at Vercel.

Stack requirements: Next.js 16 (Node ≥ 20.9; use Node 24), pnpm 11.2.2.

## Shared hosting path: static export

A throwaway copy built successfully with Next.js 16.4.6 and generated the full static route set (104 pages including metadata routes). The needed code changes are small but real:

1. Add `output: 'export'` and `images: {unoptimized: true}` to `next.config.ts`.
2. Remove `headers()` from `next.config.ts`; move the security headers to the web server (`.htaccess` on Apache/cPanel, nginx conf on a VPS). `headers()` is unsupported with static export.
3. Add `export const dynamic = 'force-static'` to `src/app/sitemap.ts`, `src/app/robots.ts` and `src/app/manifest.ts`; Next.js 16 rejects those metadata routes without it.
4. Delete `src/proxy.ts`. Static export does not support middleware/proxy, so `/` language detection and the `/` redirect must be recreated on the host (for example `/` → `/ru`, or language selection in `.htaccess`). The simplest fallback is a permanent `/` → `/ru` redirect.
5. Make extensionless URLs work on the host: the test produced `ru.html` (and `ru/` with payload files), not `ru/index.html`, and no root `index.html`. Configure Apache/nginx rewrites or set `trailingSlash: true` and align the redirects and sitemap.
6. Set `NEXT_PUBLIC_SITE_URL=https://<domain>` for the build, and move all headers/redirects into host configuration.

Trade-offs: automatic browser-language detection at `/` is lost unless recreated; previews and instant rollback disappear; every future feature that needs a Node server (API routes, server actions, ISR, server-side locale detection) would force a return to VPS/Vercel. The site's current feature set does not need any of those.

## Hoster.by options and cost

| Option                     | Fit for this site      | Changes / notes                                                                                                                                                                                                                                                                                                       |
| -------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared Unix hosting        | Static export          | Five plans: Лайт 8.20, Стандарт 21.30, Оптима 26.20, Профи 43.10, Максима 60.20 BYN/month (excl. VAT); the homepage may show a first-term discount. cPanel/PHP/MySQL; third-party listings mention Node.js, but confirm the version and process limits with support. No root, so build in CI and upload the artifact. |
| VPS / cloud server         | Current Next.js server | Root access; Node.js 24 + nginx + systemd/PM2. Keep `next start` or switch to `output: 'standalone'`. VPS price depends on the configurator and is not in the price list shown above; add server administration time or pay hoster.by's administration service if needed.                                             |
| Vercel (current)           | Full current behaviour | No migration; already connected to `main` with previews and rollback. See [vercel-deployment.md](vercel-deployment.md).                                                                                                                                                                                               |
| Domain / mail at hoster.by | Independent of hosting | `.by` registration 45 BYN/year; 1 GB mailbox 4 BYN/month. Can point at Vercel.                                                                                                                                                                                                                                        |

Other costs to keep in mind: hoster.by sells SSL certificates and lists state registration of a national-segment information resource at 34 BYN. Whether hosting in Belarus puts this site in the national segment and requires registration should be confirmed with hoster.by or БелГИЭ; this is not legal advice.

## CI/CD design if we move

The baseline to preserve is the current Vercel workflow: push to `main` → production, other branches → preview, instant rollback. On hoster.by that has to be rebuilt:

1. **GitHub Actions on `main`** (and `workflow_dispatch`): Node 24, pnpm 11.2.2, `pnpm install --frozen-lockfile`, `pnpm check`, then `pnpm build` with `NEXT_PUBLIC_SITE_URL`.
2. **Shared hosting deploy:** upload only the generated static directory with FTPS/SFTP (prefer SSH/SFTP if the plan provides it). Use a dedicated deploy account, keep `.well-known`, `.htaccess` and any mail/panel files out of the sync, and remove stale hashed assets. FTP over TLS is the minimum; plain FTP is not acceptable.
3. **VPS deploy:** build in Actions, ship the server artifact (or `output: 'standalone'`) with `rsync` over SSH to a release directory, switch a symlink, restart the systemd service, then smoke-test `/ru`, `/be`, `/en` and the sitemap. Keep a previous release for rollback.
4. **Secrets:** only deploy credentials (SSH key or FTP password, host, user) live in GitHub Environment/repository secrets. The site itself needs no secrets. Use a dedicated deploy key and restrict it; never commit credentials.
5. **No previews for free:** a PR branch cannot be published to the same domain without extra setup. If previews matter, use a second temporary host/subdomain or stay on Vercel.
6. **Rollback:** Vercel is fastest (promote an older deployment). On a VPS, keep the previous release directory/symlink or revert the commit and redeploy. On shared hosting, retain the previous `out/` archive.

A cPanel/Plesk Git-pull feature, if present, is not a CI/CD system: it can pull files but will not run `pnpm check`, build Next.js or manage a Node process. Do not plan on it.

Hoster.by's IT-outsourcing service can manage server administration and CI/CD for a fee; that is a managed service, not part of the hosting plan. For this small site, a short self-owned GitHub Actions workflow is cheaper and more transparent.

## Recommendation

1. **Default:** keep Vercel; add the `.by` domain and mail at hoster.by, point DNS to Vercel. This answers the address/trust goal without losing the working deployment pipeline.
2. **If Belarus hosting is required:** use a hoster.by VPS and keep the code unchanged. Build in GitHub Actions, deploy over SSH/rsync, run a systemd service behind nginx with TLS.
3. **If cost is the main driver:** static export plus the cheapest Unix plan is viable (tested), but budget for the small export conversion and accept the loss of `/` language detection, server headers and previews.
4. **Before migration:** confirm the chosen plan's Node.js version (≥ 20.9), SSH/SFTP availability, process limits and the national-segment registration requirement. None of this blocks a later migration; the repository stays Vercel-deployable.

## Sources

- [Hoster.by Unix hosting](https://hoster.by/service/hosting/unix/)
- [Hoster.by price list No. 22-26](https://hoster.by/clients/public/hosting/np/price1/) (effective 17.12.2026)
- [Hoster.by VPS](https://hoster.by/service/cloud/server/)
- [Hoster.by about / IT-outsourcing and DevOps services](https://hoster.by/clients/about-us/)
- [WebsitePlanet review of Hoster.by](https://www.websiteplanet.com/ru/web-hosting/hoster-by/) (third-party overview of Unix plans and listed technologies)
- [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)
- [Next.js `proxy` convention](https://nextjs.org/docs/app/api-reference/file-conventions/proxy)
- [Vercel deployment runbook](vercel-deployment.md)
