# NM Bath Upgrades

Marketing site for NM Bath Upgrades, a DBA of Neptune Monkey LLC. NM Construction is a DBA of that company, not a separate legal entity. Main focus: Aberdeen and the surrounding area, serving northeast South Dakota. Special trips statewide are by arrangement. Phone: (605) 290-6399. Do not publish a street address or ZIP. The street address is a home.

The site is a static [Astro](https://astro.build/) build. It is meant to be hosted on GitHub Pages for the GitHub account **NeptuneMonk**, with the custom domain **nmbathupgrades.com**.

## Run it locally

Requires Node.js 22.12 or newer.

```bash
npm ci
npm run dev
```

Open http://127.0.0.1:43921/

```bash
npm test
npm run build
npm run check:html
npm run typecheck
npm run preview
```

`npm run build` writes the site to `dist/`.

## Edit the business facts in one place

| What | File |
| --- | --- |
| Name, phone, email, Facebook | `src/data/business.ts` |
| Town list | `src/data/areas.ts` |
| Services | `src/data/services.ts` |
| Quote form endpoint | `src/data/quote.ts` |
| Project photos | `src/data/gallery.ts` |
| Reviews | `src/data/reviews.ts` |

`src/data/areas.ts` is the only town list. Each town needs its own paragraphs. Do not copy one town's text and swap the name. `npm test` checks that the openings differ and that each town page has real body copy.

## Quote form

Quote requests go through [FormSubmit](https://formsubmit.co/). The only setting to change is `quoteRecipientEmail` in `src/data/quote.ts`. That value is the form's delivery target, not the public email. The form posts to `https://formsubmit.co/` plus that value. The address on the site is `email` in `src/data/business.ts`.

The first live submission sends a FormSubmit activation email to that inbox. Open it and click the confirm link once. Until that click, FormSubmit will not deliver the request. After activation, FormSubmit can give you a random alias. Put that alias in `quoteRecipientEmail` in place of the real address so the public form action no longer shows the inbox.

The form also sends a hidden honeypot named `_honey` (not tab-focusable). FormSubmit drops the submission if that field is filled. A successful post returns to `https://nmbathupgrades.com/quote-received/`. The phone number stays next to the form.

To use another service instead, set `quoteRecipientEmail` to `""` and set `quoteFormActionOverride` to one URL:

| Service | Value |
| --- | --- |
| Formspree | `https://formspree.io/f/xxxxxxxx` |
| Basin | `https://usebasin.com/f/xxxxxxxx` |
| Web3Forms | `https://api.web3forms.com/submit?access_key=YOUR_ACCESS_KEY` |

Formspree and Basin use a honeypot named `_gotcha`. Web3Forms uses a checkbox named `botcheck`. Formspree and Web3Forms also redirect to the quote-received page. In Basin, set that redirect in the Basin dashboard. These endpoints are public in the page HTML. Do not put a mailbox password in `quote.ts`.

## Placeholders to fill before launch

Approved project photos, the NM logo, the tub-to-shower walk-through, and the Cindy and Terry review are already on the site. Do not add a street address or ZIP anywhere.

Still open:

- [ ] Open the first FormSubmit activation email at the quote inbox and click the confirm link once.
- [ ] Add public hours in `src/data/business.ts` (`hours`) if you want them shown.
- [ ] Add `licenseNumber` only if you want that exact number displayed.
- [ ] In Basin only: set the success redirect to `https://nmbathupgrades.com/quote-received/`.

Two stills were left out on purpose: `tub-to-shower-after-showerhead-corner-shelf` (caulk blob) and `tub-to-shower-after-door-roller-hardware` (unfinished ceiling paint). They are not in the gallery.

Search the repo for `TODO(owner)` to find the same notes next to the code.

## Deploy on GitHub Pages

The workflow is `.github/workflows/pages.yml`. It runs on every push to `main`, builds the site, and deploys with GitHub Actions. The published site includes `CNAME` (`nmbathupgrades.com`) and `.nojekyll`.

GitHub's current docs say a custom domain for an **Actions** site is saved in the repository Pages settings. Saving it there does not write a `CNAME` file, and GitHub does not require one for Actions. This repo still ships `public/CNAME` so the domain is in the project, and so a branch-based publish would be correct. You still have to save the domain in Pages settings.

### 1. Put the repo on the NeptuneMonk account

The `www` record below points at `NeptuneMonk.github.io`. That only works if the Pages site is published from the **NeptuneMonk** GitHub account. A repo on a different account needs a different `www` target (`that-username.github.io`).

Create an empty repository, for example `nmbathupgrades`, under NeptuneMonk. Do not add a README there if you are about to push this project. Then, from this project:

```bash
git remote add github git@github.com:NeptuneMonk/nmbathupgrades.git
git push -u github main
```

Use HTTPS if you do not use SSH:

```bash
git remote add github https://github.com/NeptuneMonk/nmbathupgrades.git
git push -u github main
```

If this folder is already connected to a different GitHub remote, add `github` as a second remote (or replace the URL) and push `main` there. That is the mirror. The NeptuneMonk repo is the one Pages should build.

### 2. Turn on Pages

On that repository:

1. Settings → Pages.
2. Build and deployment → Source: **GitHub Actions**.
3. The workflow runs on the push. Wait until it succeeds. Re-run it from the Actions tab if the first run started before Pages was enabled.
4. Under Custom domain, enter `nmbathupgrades.com` and save.
5. Verify the domain for GitHub Pages before you point DNS at it, so nobody else can attach the domain to their repo. GitHub gives you a TXT record for that check. Add it. Do not remove the Google verification TXT already on the domain.

Docs: [Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) and [Verifying your custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).

Add the custom domain on GitHub **before** changing Namecheap. Pointing DNS at GitHub while no NeptuneMonk repo claims the domain leaves it open to takeover.

### 3. Namecheap DNS

These values were read from the live domain on 25 November 2026. Edit Advanced DNS. Do this in one sitting so mail does not break.

**Replace the website records.** The domain currently points at the previous host (apex A records including `54.192.100.62`, `54.192.100.51`, `54.192.100.108`, `54.192.100.70`, and `216.24.57.1`, and `www` CNAME `web.polsia.app`). Remove those website records. Do not leave the old A records in place next to GitHub's.

Add all four A records and all four AAAA records. GitHub's documented Pages addresses:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `NeptuneMonk.github.io` |

The `www` CNAME target is `NeptuneMonk.github.io` with **no repository name** on the end. Do not point `www` at the apex. GitHub will redirect `www.nmbathupgrades.com` to `https://nmbathupgrades.com` once the custom domain saved in Pages is the apex and both DNS records exist.

TTL can stay Automatic.

**Keep these records.** Do not delete them, and do not let a setup wizard replace the MX records. GitHub Pages does not receive email. Namecheap email forwarding depends on the MX records below.

| Type | Host | Priority | Value |
| --- | --- | --- | --- |
| MX | `@` | 10 | `eforward1.registrar-servers.com` |
| MX | `@` | 10 | `eforward2.registrar-servers.com` |
| MX | `@` | 10 | `eforward3.registrar-servers.com` |
| MX | `@` | 15 | `eforward4.registrar-servers.com` |
| MX | `@` | 20 | `eforward5.registrar-servers.com` |
| TXT | `@` | | `google-site-verification=y-os8KPewyzUcWdec5tLPMIuiuG9Y5GKyGEa94PI45I` |

Also keep the existing SPF TXT unless you have already moved mail off the old host:

```text
v=spf1 include:spf.easywp.com ~all
```

Deleting that SPF record can break mail that still sends through EasyWP. Adding GitHub's domain-verification TXT does not replace the Google one. A hostname can have more than one TXT record.

After Namecheap shows the four A records, four AAAA records, and the `www` CNAME, wait for GitHub to issue the certificate. Then turn on **Enforce HTTPS** in Pages settings. That checkbox can take up to a day to appear.

Check from a terminal:

```bash
dig nmbathupgrades.com +short A
dig nmbathupgrades.com +short AAAA
dig www.nmbathupgrades.com +short CNAME
dig nmbathupgrades.com +short MX
dig nmbathupgrades.com +short TXT
```

A and AAAA should match the table. `www` should be `NeptuneMonk.github.io`. MX and the Google TXT should be unchanged.
