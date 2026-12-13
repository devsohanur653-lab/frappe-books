# Sohan ERP branding

This branch (`whitelabel/sohan-erp`) re-skins Frappe Books as **Sohan ERP**.
It changes colours, logo and the user-facing app name, and hides links to the
upstream documentation and the framework's apps screen. Business logic, data
models, backend code, routes, doctypes and the internal app name
(`frappe_books`) are untouched.

## Files

| File | Change | Upstream churn* |
|---|---|---|
| `frontend/src/branding/theme.css` | **New.** All colour token overrides. | none (new) |
| `frappe_books/translations/en.csv` | **New.** "Frappe Books"/"Books" UI strings → "Sohan ERP". | none (upstream removed this folder in Sep 2026) |
| `BRANDING.md` | **New.** This file. | none (new) |
| `frontend/src/branding/brand.ts` | **New.** `SHOW_UPSTREAM_DOCS`, `SHOW_APPS_SCREEN` switches (both `false`). | none (new) |
| `frontend/src/styles/index.css` | +1 line: `@import '../branding/theme.css';` | ~20 commits / 6 months |
| `frontend/index.html` | Window `<title>` (`Sohan ERP`) and `apple-mobile-web-app-title`. | ~5 commits / 6 months |
| `frontend/src/utils/appMenu.ts` | Hide the Documentation and Apps menu entries; `openDocumentation` (F1) does nothing. | check before merging |
| `frontend/src/components/SearchBar.vue` | Hide the search dialog's Help (docs) button. | check before merging |
| `frontend/src/utils/getStartedConfig.ts` | Drop the docs links from Get Started. | check before merging |
| `frontend/src/components/ShortcutsHelper.vue` | Drop the F1 "Open documentation" row. | check before merging |
| `frontend/src/branding/SalesContact.vue` | **New.** "For sales" WhatsApp and email block; the contact itself is `SALES_CONTACT` in `brand.ts`. | none (new) |
| `frontend/src/components/Sidebar.vue` | +3 lines: shows `SalesContact` above "Hide sidebar". | check before merging |
| `frappe_books/public/pwa/manifest.json` | `name`, `short_name`. | 1 commit / 6 months |
| `frappe_books/public/books-icon.png` | Logo (desk apps screen), swapped in place. | 1 commit / 6 months |
| `frappe_books/public/pwa/icon.svg` | Favicon / PWA icon, swapped in place. | 1 commit / 6 months |
| `frappe_books/public/pwa/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | PWA icons, swapped in place (same sizes). | 1 commit / 6 months |

\* `git log upstream/develop -- <file>` since 2026-06-01, checked 2026-12-13.

The logo is a **placeholder** (blue rounded square with a white "S"). To use
the real logo, overwrite the same files with the same pixel sizes:
`books-icon.png` 160×157, `icon-192.png` 192×192, `icon-512.png` 512×512,
`icon-maskable-512.png` 512×512 (opaque, artwork inside the middle 80%),
`apple-touch-icon.png` 180×180 (opaque), and `icon.svg`.

## Overridden tokens (`theme.css`)

frappe-ui emits its colour tokens as CSS custom properties on `:root` and
`[data-theme="dark"]`. `theme.css` reassigns some of them; component classes
(`bg-surface-gray-10`, `text-ink-blue-link`, …) stay as they are.

| Token | Light | Dark | What it colours |
|---|---|---|---|
| `--surface-gray-10` | `#2563EB` | `#60A5FA` | Primary (solid) buttons, checked checkbox/radio/switch, solid badge, progress |
| `--surface-gray-9` | `#1D4ED8` | `#3B82F6` | Primary hover, selected calendar day |
| `--surface-gray-8` | `#1E40AF` | `#2563EB` | Primary active, sidebar-rail marker |
| `--surface-blue-1/2/3/4` | `#EFF6FF` / `#EFF6FF` / `#DBEAFE` / `#BFDBFE` | (frappe-ui) | Subtle blue surfaces, `theme="blue"` subtle buttons |
| `--surface-blue-6/7/8` | `#2563EB` / `#1D4ED8` / `#1E40AF` | same | `theme="blue"` solid buttons |
| `--ink-blue-5`, `--ink-blue-link` | `#2563EB` | `#60A5FA` | Blue text and links |
| `--outline-blue-1`, `--outline-blue-4` | `#BFDBFE`, `#2563EB` | (frappe-ui) | Blue outline buttons |
| `--ink-gray-5` | `#64748B` (secondary) | (frappe-ui) | Muted / secondary text |

Tooltips (`[data-slot=bubble]`, `[data-slot=arrow]`) and toasts
(`[data-sonner-toast]`) also use `surface-gray-10/9/8`, so `theme.css`
gives them back frappe-ui's neutral values and they stay dark grey.

The sidebar's open page is a solid `#2563EB` row with white text and icon, and
other rows tint light blue on hover. `theme.css` does this by re-valuing
`--surface-elevation-3`, `--surface-gray-2` and `--ink-gray-*` inside
`[data-slot=sidebar-item][data-state=active|inactive]` only.

Input boxes and focus rings keep frappe-ui's neutral colours.

Brand values live in `--brand-*` variables at the top of `theme.css`; change
them there.

### Known limits

- A **disabled** checked switch uses `surface-gray-7`, which is not overridden,
  so it stays grey.
- Dashboard charts use frappe-ui's chart palette, not these tokens.
- The name override is the `en` translation catalogue, so it applies to users
  whose language is English (`en`, `en-US`, …). For another language, add a
  `frappe_books/translations/<lang>.csv` with the same source strings.
- Upstream adds new "Books" strings from time to time. After a merge, run
  `grep -rn 'Frappe Books\|Books' frontend/src --include=*.vue --include=*.ts`
  and add any new user-facing ones to `en.csv`.

## Site settings (not in git)

Set on the site, so redo them on a new site (`bench --site <site> console`):

- System Settings: `app_name` = `Sohan ERP`, `default_app` = `frappe_books`
  (users land on `/books` after login).
- Website Settings: `app_name` = `Sohan ERP`, `footer_powered` = `© Sohan ERP`
  (replaces "Built on Frappe" on the login page; it holds the "For sales"
  WhatsApp and email links), `copyright` = `Sohan ERP`, `show_footer_on_login` = 1,
  `favicon`, `app_logo`,
  `splash_image` = the Sohan ERP icons, `disable_signup` = 1.
- Navbar Settings: `app_logo`.

What still shows the framework: the page source (`/assets/frappe/…`,
`<meta name="generator">`, an HTML comment), `/api/method/…` URLs, the `sid`
cookie, and the `/app` desk for System Managers.

## Updating from upstream

```bash
cd apps/frappe_books
git fetch --unshallow upstream   # first time only: bench clones with --depth 1
git fetch upstream

git switch whitelabel/sohan-erp
git rebase upstream/version-16   # or upstream/develop, whichever this fork tracks
# Conflicts, if any, are in index.css (1 line), index.html (2 lines)
# or manifest.json (2 lines): keep upstream's version and re-apply the line.

cd ../.. && bench build --app frappe_books && bench --site <site> clear-cache
```

Rebase is preferred over merge here: it keeps the branding as a short stack of
commits on top of upstream (`git log upstream/version-16..whitelabel/sohan-erp`).
