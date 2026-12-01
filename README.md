# Portfolio

React and Vite portfolio with optional PostHog visitor and engagement analytics.

## Development

```sh
npm ci
npm run dev
```

Run `npm test` for analytics regression checks and `npm run build` for a production build.

## Configure PostHog on Vercel

1. Create or open a project at [PostHog](https://app.posthog.com/). Copy its public **project token** and ingestion host from the project's setup instructions/settings.
2. In Vercel, open **prateush-portfolio → Environment Variables** and add:

   | Variable | Value |
   | --- | --- |
   | `VITE_POSTHOG_PROJECT_TOKEN` | Your public project token, normally starting with `phc_` |
   | `VITE_POSTHOG_HOST` | `https://us.i.posthog.com` for US Cloud, or `https://eu.i.posthog.com` for EU Cloud |

   Select **Production**. Add them to Preview only if you want preview traffic in the same PostHog project.
3. Merge the analytics changes and deploy. If you add or change variables after a deployment, **redeploy**: Vite embeds these values at build time.
4. Visit `https://prateushsharma.in` with a browser that permits analytics. In PostHog, open **Activity** to check for `$pageview`, then click a project link, download the resume, and scroll to check the custom events below.
5. Open **Web Analytics** for visitor counts, approximate countries/cities, devices, referrers, and campaign sources. If location data is missing, check that PostHog's **GeoIP transformation** is enabled under Data pipelines.

Use only the public project token here. `VITE_` values are visible in the browser bundle; never use a personal or secret API key. The example token is a placeholder and is ignored by the integration.

Analytics is disabled in development, on localhost/loopback hosts, when the token is missing or still the example placeholder, and when the browser sends Do Not Track. Blockers can also prevent delivery. A Vercel preview on a public hostname is a production build and can send analytics if its token is configured.

For local configuration, copy `.env.example` to `.env.local`; `.env.local` is ignored by Git. The local development server intentionally does not send analytics.

## Events

| Event | Meaning |
| --- | --- |
| `$pageview`, `$pageleave` | SDK page visits and departures |
| `portfolio_click` | Click with category, section, destination, and project name where relevant |
| `resume_download` | Click on the resume download link; does not confirm the download finished |
| `github_click`, `linkedin_click`, `social_click`, `email_click` | Clicks to contact/social destinations |
| `view_projects_click`, `navigation_click`, `button_click`, `link_click` | Other categorized interactions |
| `section_view` | A section enters the top 80% of the viewport, once per page load |
| `scroll_milestone` | First time reaching 25%, 50%, 75%, 90%, or 100% scroll depth |

Each tracked click sends both `portfolio_click` and its category event. Count either one for a report to avoid counting the same click twice.

The SDK initializes once. DOM listeners and section observation start after React mounts the page and are removed on unmount, including StrictMode's development remount. Tall sections can be tracked without needing 20% of their full height on screen.

Visitors remain anonymous: this site does not call `identify`, enable session recordings, or use automatic click capture. The custom click destination omits email addresses and URL queries. PostHog's pageview events still include page URL and campaign metadata, so do not put sensitive information in links.

## Track application and social links

Add UTM parameters to shared portfolio links, for example:

```text
https://prateushsharma.in/?utm_source=linkedin&utm_medium=social&utm_campaign=portfolio
https://prateushsharma.in/?utm_source=job_application&utm_medium=referral&utm_campaign=nethermind
```

PostHog reads these automatically. They identify which link brought a visit, not the visitor's real identity; links can be forwarded.

PostHog setup: [React integration](https://posthog.com/docs/libraries/react) · [Web analytics dashboard](https://posthog.com/docs/web-analytics/dashboard).

