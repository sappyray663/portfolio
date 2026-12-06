# Saptashwa Ray | Personal Portfolio

![Portfolio screenshot](./portfolio-screenshot.png)

A responsive, hand-coded portfolio for a front-end developer from Siliguri, India. It combines a dark, starfield-themed design with a few interactive touches: a physics-based comet on the Journey page, a searchable "Ask Sappy" assistant, and a contact form that delivers messages to Discord through a serverless function.

**Live site:** [portfolio-saptashwa-ray.vercel.app](https://portfolio-saptashwa-ray.vercel.app)

## Features

- **Responsive layout** with a mobile navigation menu and a shared container system
- **Journey page** with a story timeline and an interactive comet (mouse and touch drag, orbit and chase physics)
- **"Ask Sappy"** search on the About page, which ranks answers from `data.json` by keyword relevance and offers suggestion chips
- **Projects page** with cards linking to each GitHub repository
- **Contact form** with client-side and server-side validation, a honeypot spam field, a client cooldown, and clear success and error messages
- **Accessibility**: semantic landmarks, form labels, visible keyboard focus, high-contrast text, and `prefers-reduced-motion` support
- **Intro loader** shown once per browser session, not on every page

## Tech Stack

| Area | Tools |
| --- | --- |
| Front end | HTML5, CSS3 (custom properties, grid, flexbox), vanilla JavaScript |
| Backend | One Node.js serverless function (`api/contact.js`) |
| Hosting | Vercel |
| Icons and fonts | Font Awesome, Google Fonts (Albert Sans, Fira Code) |

No build step or framework is required.

## Project Structure

```
.
├── index.html          # Home
├── about.html          # About + "Ask Sappy"
├── projects.html       # Project cards
├── contact.html        # Contact form
├── journey.html        # Story timeline + comet
├── style.css           # Shared styles
├── journey.css         # Journey-only styles
├── common.js           # Loader (once per session) and mobile menu
├── about.js            # Search and ranking logic
├── contact.js          # Form submission
├── journey.js          # Comet physics
├── data.json           # Knowledge base for "Ask Sappy"
├── favicon.svg
├── package.json
└── api/
    └── contact.js      # Serverless function: validates and forwards to Discord
```

## Getting Started

The site is static, so you can run it locally in two ways.

**Front end only** (the contact form will not send):

```bash
git clone https://github.com/sappyray663/portfolio.git
cd portfolio
npx serve .
```

**Full site including the contact function** (requires the [Vercel CLI](https://vercel.com/docs/cli)):

```bash
npm i -g vercel
vercel dev
```

## Configuration

The contact form posts to `/api/contact`, which forwards messages to a Discord channel. The webhook URL is stored as an environment variable and is never shipped to the browser.

1. In Discord, open **Server Settings → Integrations → Webhooks** and create a webhook.
2. In Vercel, open **Project → Settings → Environment Variables** and add:

   | Name | Value |
   | --- | --- |
   | `DISCORD_WEBHOOK_URL` | your webhook URL |

3. Redeploy.

For local development with `vercel dev`, put the same variable in a `.env` file. This file is already listed in `.gitignore`.

> Never commit a webhook URL or any API key. If one is exposed, delete it and create a new one.

## Deployment

1. Push the repository to GitHub.
2. Import it in [Vercel](https://vercel.com/new). No framework preset or build command is needed.
3. Add the `DISCORD_WEBHOOK_URL` environment variable and deploy.

## Customizing "Ask Sappy"

Answers come from `data.json`. Each entry has this shape:

```json
{
  "id": "stack-frontend",
  "topic": "Frontend Skills",
  "text": "The answer shown to the visitor.",
  "keywords": ["html", "css", "javascript"]
}
```

Add entries or keywords to teach the assistant new topics. Matches in `keywords` count most, followed by `topic`, then `text`.

## Roadmap

- Screenshots and live-demo links on each project card
- A dev notes section for tutorials and project retrospectives
- Full-stack projects, as the learning path in the Journey page progresses

## Author

**Saptashwa Ray**
[GitHub](https://github.com/sappyray663) · [LinkedIn](https://www.linkedin.com/in/saptashwa-ray-b9799134a/)

Feedback and collaboration are welcome. Reach out through the contact form on the site.
