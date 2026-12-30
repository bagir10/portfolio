import type { HtmlTagDescriptor, Plugin } from 'vite'
import { certifications } from '../src/data/certifications.ts'
import { honors } from '../src/data/honors.ts'
import { profile } from '../src/data/profile.ts'
import { skills } from '../src/data/skills.ts'
import type { Lang } from '../src/data/types.ts'
import { bootCss, bootHtml } from './boot-skeleton.ts'

/**
 * Address of the published site, without a trailing slash.
 *
 * 1. SITE_URL, when you set it yourself (needed for a custom domain).
 * 2. On Cloudflare Pages, worked out from CF_PAGES_URL: the part before the first dot is
 *    the id of that one deployment, the rest is the permanent <project>.pages.dev address.
 * 3. Otherwise empty: links in the head stay relative and the browser completes them.
 */
function siteUrl(): string {
  const own = process.env.SITE_URL?.trim()
  if (own) return own.replace(/\/+$/, '')
  const pages = process.env.CF_PAGES_URL?.trim()
  const match = pages?.match(/^https:\/\/[^.]+\.([^./]+\.pages\.dev)/)
  if (match) return `https://${match[1]}`
  return ''
}

const pathOf = (lang: Lang) => (lang === 'az' ? '/az/' : '/')

function structuredData(lang: Lang, base: string) {
  const other: Lang = lang === 'en' ? 'az' : 'en'
  const url = (path: string) => `${base}${path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: url(pathOf(lang)),
    inLanguage: lang,
    name: profile.seo.title[lang],
    description: profile.seo.description[lang],
    mainEntity: {
      '@type': 'Person',
      '@id': `${url('/')}#person`,
      name: profile.name[lang],
      alternateName: [profile.name[other], profile.contact.githubUser],
      description: profile.bio.short[lang],
      image: url(profile.portrait.photo),
      url: url(pathOf(lang)),
      email: profile.contact.mailto,
      telephone: profile.contact.phone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: lang === 'en' ? 'Khankendi' : 'Xankəndi',
        addressCountry: 'AZ',
      },
      affiliation: {
        '@type': 'CollegeOrUniversity',
        name: lang === 'en' ? 'Karabakh University' : 'Qarabağ Universiteti',
      },
      knowsLanguage: ['az', 'tr', 'en'],
      knowsAbout: skills.map((skill) => skill.name[lang]),
      award: honors.map((honor) => honor.title[lang]),
      hasCredential: certifications.map((item) => ({
        '@type': 'EducationalOccupationalCredential',
        name: item.title[lang],
        credentialCategory: 'certificate',
        dateCreated: item.date,
        ...(item.credentialId ? { identifier: item.credentialId } : {}),
        ...(item.verifyUrl ? { url: item.verifyUrl } : {}),
        recognizedBy: { '@type': 'Organization', name: item.issuer[lang] },
      })),
      sameAs: [profile.contact.github, profile.contact.linkedin],
    },
  }
}

function headTags(lang: Lang, base: string): HtmlTagDescriptor[] {
  const title = profile.seo.title[lang]
  const description = profile.seo.description[lang]
  const url = `${base}${pathOf(lang)}`
  const picture = `${base}/og/og-${lang}.jpg`
  const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({ tag: 'meta', attrs, injectTo: 'head' })
  const link = (attrs: Record<string, string>): HtmlTagDescriptor => ({ tag: 'link', attrs, injectTo: 'head' })

  return [
    { tag: 'title', children: title, injectTo: 'head' },
    meta({ name: 'description', content: description }),
    meta({ name: 'author', content: profile.name[lang] }),
    meta({ name: 'theme-color', content: '#050506' }),
    meta({ name: 'color-scheme', content: 'dark' }),

    ...(base ? [link({ rel: 'canonical', href: url })] : []),
    link({ rel: 'alternate', hreflang: 'en', href: `${base}/` }),
    link({ rel: 'alternate', hreflang: 'az', href: `${base}/az/` }),
    link({ rel: 'alternate', hreflang: 'x-default', href: `${base}/` }),

    link({ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }),
    link({ rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }),
    link({
      rel: 'preload',
      as: 'image',
      type: 'image/webp',
      href: profile.portrait.cutout,
      fetchpriority: 'high',
    }),
    link({ rel: 'preload', as: 'image', type: 'image/svg+xml', href: profile.portrait.aura, fetchpriority: 'high' }),

    meta({ property: 'og:type', content: 'profile' }),
    meta({ property: 'og:site_name', content: profile.name.en }),
    meta({ property: 'og:title', content: title }),
    meta({ property: 'og:description', content: description }),
    meta({ property: 'og:url', content: url }),
    meta({ property: 'og:image', content: picture }),
    meta({ property: 'og:image:width', content: '1200' }),
    meta({ property: 'og:image:height', content: '630' }),
    meta({ property: 'og:image:alt', content: title }),
    meta({ property: 'og:locale', content: lang === 'en' ? 'en_US' : 'az_AZ' }),
    meta({ property: 'og:locale:alternate', content: lang === 'en' ? 'az_AZ' : 'en_US' }),
    meta({ name: 'twitter:card', content: 'summary_large_image' }),
    meta({ name: 'twitter:title', content: title }),
    meta({ name: 'twitter:description', content: description }),
    meta({ name: 'twitter:image', content: picture }),

    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      children: JSON.stringify(structuredData(lang, base)).replaceAll('<', '\\u003c'),
      injectTo: 'head',
    },
  ]
}

function noscript(lang: Lang): string {
  const { contact } = profile
  return `<noscript>
      <div class="no-js">
        <h1>${profile.name[lang]}</h1>
        <p>${profile.seo.description[lang]}</p>
        <p><a href="${contact.mailto}">${contact.email}</a><br>
        <a href="${contact.github}">GitHub</a><br>
        <a href="${contact.linkedin}">LinkedIn</a></p>
      </div>
    </noscript>`
}

const noscriptCss =
  '.bs{display:none}.no-js{max-width:40rem;margin:0 auto;padding:15vh 20px;color:#f6f4f0;font:1.05rem/1.6 system-ui,sans-serif}.no-js a{color:#3b82f6}'

/** The two font files the first screen needs; the rest load when a character asks for them. */
const earlyFonts = [/geologica-latin-wght-normal-[\w-]+\.woff2$/, /onest-latin-wght-normal-[\w-]+\.woff2$/]

/** Fills in the head of both pages from src/data and adds robots.txt and sitemap.xml. */
export function siteHtml(): Plugin {
  const base = siteUrl()

  return {
    name: 'site-html',

    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const lang: Lang = ctx.path.startsWith('/az') ? 'az' : 'en'
        const fonts = Object.keys(ctx.bundle ?? {}).filter((file) => earlyFonts.some((name) => name.test(file)))
        return {
          html: html.replace('<div id="root"></div>', `${noscript(lang)}\n    <div id="root">${bootHtml}</div>`),
          tags: [
            ...headTags(lang, base),
            { tag: 'style', children: bootCss, injectTo: 'head' },
            { tag: 'noscript', children: [{ tag: 'style', children: noscriptCss }], injectTo: 'head' },
            ...fonts.map((file): HtmlTagDescriptor => ({
              tag: 'link',
              attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${file}`, crossorigin: '' },
              injectTo: 'head',
            })),
          ],
        }
      },
    },

    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}/sitemap.xml\n` : ''}`,
      })
      if (!base) return
      const alternates = `
    <xhtml:link rel="alternate" hreflang="en" href="${base}/"/>
    <xhtml:link rel="alternate" hreflang="az" href="${base}/az/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${base}/"/>`
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${base}/</loc>${alternates}
  </url>
  <url>
    <loc>${base}/az/</loc>${alternates}
  </url>
</urlset>
`,
      })
    },
  }
}
