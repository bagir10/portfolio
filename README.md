# Baghir Asadullayev, portfolio

One-page bilingual portfolio (English and Azerbaijani). Vite, React, TypeScript, Tailwind CSS, Motion, lucide-react.

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer. In a terminal, inside this folder:

```bash
npm install       # once
npm run dev       # work on it:  http://localhost:5173
```

To see exactly what visitors will get:

```bash
npm run build     # writes the finished site to dist/
npm run preview   # opens it at  http://localhost:4173
```

`npm run lint` checks the code. English is at `/`, Azerbaijani at `/az/`.

## Change the content

Everything you read on the site lives in `src/data/`. Every text has an `en` and an `az` version.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, tagline, bio, facts, contact links, search engine texts |
| `experience.ts` | Timeline |
| `projects.ts` | Projects and repositories |
| `certifications.ts`, `courses.ts` | Certificates, IDs, verification links |
| `skills.ts` | The 18 skills and where each one comes from |
| `transcript.ts` | Karabakh University results |
| `honors.ts` | Honors, forums, appreciation |
| `github.ts` | Saved copy of the contribution calendar |
| `i18n.ts` | Buttons, headings, dates |

The counters in the hero count these lists, so they are always right. `slug` is the address of an item (`/?view=projects/aztourism-guide`): keep it unique, in lowercase, with dashes.

## Pictures

**Portrait**, in `public/images/`:

- `profile.jpg` is the portrait blended into the dark blue background.
- `profile-cutout.webp` is the same portrait with no background. This is the one the hero shows.
- `profile-aura.svg` is the halftone light drawn around that outline.

To use a new photo, remove its background, save it as `profile-cutout.webp` (about 1360 x 1100, transparent), and replace `profile.jpg` too. If you only have an ordinary photo, save it as `profile.jpg` and delete the other two: the hero then fades the photo into the page. If there is no photo at all, it draws the initials.

**Certificates**, in `public/images/certificates/`. Add the file, then one line to the entry in `src/data`:

```ts
image: '/images/certificates/my-certificate.jpg',
```

About 1600 px wide is enough; JPG, PNG and WebP all work. Two optional lines make loading smoother: `thumb` (a copy about 800 px wide) and `ratio` (width divided by height). An entry with no picture gets a drawn tile, never a broken image.

**WRC 2025.** The entry has no picture yet, so it shows a gripper emblem. When you have one, save it as `public/images/certificates/wrc-2025.jpg` and add this line to the `wrc-2025` entry in `src/data/honors.ts`:

```ts
image: '/images/certificates/wrc-2025.jpg',
```

## Publish on Cloudflare Pages

**From GitHub:** in the Cloudflare dashboard open Workers & Pages, choose Create application, the Pages tab, then Import an existing Git repository. Build command `npm run build`, build output directory `dist`. If this folder sits inside a larger repository, set the root directory to `portfolio`.

**Without GitHub:** run `npm run build`, then upload the `dist` folder (drag and drop in the dashboard, or `npx wrangler pages deploy dist`).

**Address of the site.** Canonical links, the sitemap and the picture shown when someone shares the link need the full address. On `*.pages.dev` with a connected repository it is found automatically. For your own domain, or when you upload `dist` yourself, set it before building:

```bash
# Windows PowerShell
$env:SITE_URL="https://your-address"; npm run build
# macOS, Linux
SITE_URL=https://your-address npm run build
```

In the Cloudflare dashboard it is an environment variable with the same name.

## Good to know

- **GitHub activity.** The page shows the saved copy in `github.ts` and then asks [github-contributions-api.jogruber.de](https://github.com/grubersjoe/github-contributions-api), a free public service, for today's numbers. If that fails, the saved copy stays. Set `liveGithub` to `false` to make no request.
- **Sounds** are off until a visitor turns them on.
- **Less motion.** For visitors who asked their system for less motion, rows stand still and animations are skipped.
- **Links.** Every detail window has its own address, so any project or certificate can be shared directly.
