# VIDYA AI BANK — UI rebuild

A faithful rebuild of [vidyaaibank.com](https://www.vidyaaibank.com) on Next.js 16
(App Router, Turbopack) + React 19 + Tailwind CSS v4, intended as the base for
upcoming improvements.

```bash
npm run dev     # http://localhost:3000
npm run build   # 51 prerendered routes
npm run lint
```

## Routes

| Route                                | Notes                                                        |
| ------------------------------------ | ------------------------------------------------------------ |
| `/`                                  | Hero + search, stats, categories, how-it-works, trending, newsletter |
| `/ai-agents`                         | Use-case catalog with search + category pills                 |
| `/ai-agents/[id]`                    | Use case with its vendor solutions                            |
| `/ai-agents/[id]/[solutionId]`       | Vendor solution detail                                        |
| `/large-language-models` `[id]`      | LLM catalog + detail                                          |
| `/small-language-models` `[id]`      | SLM catalog + detail                                          |
| `/ai-platforms` `[id]`               | Platform catalog + detail                                     |
| `/contact`                           | Support and vendor-application tabs                           |
| `/about`, `/faq`                     | Company pages                                                 |
| `/search?q=`                         | Grouped site-wide search with match highlighting              |
| `/compare`                           | Redirects to the LLM catalog, matching production             |
| `not-found`                          | 404 with popular-category shortcuts                           |
| `/sitemap.xml`, `/robots.txt`        | Generated, matching the published files                       |

## Layout

```
app/                     routes; server components own data, client components own interaction
components/
  layout/                header (with mobile sheet) + footer
  home/                  homepage sections
  catalog/               listing primitives — breadcrumb, page hero, cards, tabs, pagination
  detail/                detail shell, share cluster, model detail
  contact/  search/       page-specific client components
  ui/                    button, badge, input, select
lib/
  data.ts                the only module that reads content
  types.ts               API-shaped types
data/dataset.json        content snapshot
```

## Content

`data/dataset.json` is a snapshot of the live catalog, pulled from the public
`vidyaaibank.com/api/v1/website/*` endpoints (agents, LLMs, SLMs, platforms,
vendor solutions, contact/vendor config, about, FAQs). Keeping it local makes
builds deterministic and lets the UI run without the backend.

Every read goes through `lib/data.ts`, so switching to the live API later means
replacing those function bodies with `fetch` calls — no component changes.

## Design tokens

Production ships Tailwind v3 + shadcn, where colors live as HSL triplets behind
`hsl(var(--token))`. This project is Tailwind v4, so the same token names are
registered in `@theme` in `app/globals.css` and the original utility classes
(`bg-primary`, `text-muted-foreground`, `border-border`, …) resolve unchanged.
Two v4 details worth knowing when editing:

- v4 renamed parts of the scale — v3 `shadow-sm`/`backdrop-blur-sm`/`rounded-sm`
  are v4 `shadow-xs`/`backdrop-blur-xs`/`rounded-xs`. The ported markup uses the
  v4 names so it renders at the original sizes.
- v4 defaults `border-color` to `currentColor`; `globals.css` restores the v3
  theme default so bare `border` classes look right.

## Deliberate differences from production

Three places where production has a visible data bug; the rebuild does the
sensible thing instead. Each is a one-line revert if exact parity is preferred.

1. **Zero context windows are hidden.** Models with `contextWindow: 0` render a
   stray `0` badge on cards and `0 tokens` on detail pages upstream.
2. **Pagination counts the filtered list.** Upstream paginates against the
   unfiltered total, so the LLM page shows "Page 1 of 2" while displaying 5
   open-source models with nothing on page 2.
3. **Selects are native.** Visually identical to the Radix triggers, without the
   popover dependency, and better behaved on touch.

Forms (contact, vendor application, newsletter) validate and confirm on the
client but have no submit endpoint wired — that is the natural next step
alongside pointing `lib/data.ts` at the live API.
