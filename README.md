# Saptashwa Ray | Personal Portfolio

![Portfolio screenshot](./portfolio-screenshot.png)

A responsive portfolio for a front-end developer from Siliguri, India, built with React and Vite. It combines a dark, starfield-themed design with a few interactive touches: a physics-based comet on the Journey page, a searchable "Ask Sappy" assistant, and a contact form that delivers messages to Discord through a serverless function.

**Live site:** [portfolio-saptashwa-ray.vercel.app](https://portfolio-saptashwa-ray.vercel.app)

## Features

- **Single-page app** with client-side routing (Home, About, Projects, Contact, Journey)
- **Responsive layout** with a mobile navigation menu
- **Journey page** with a story timeline and an interactive comet (mouse and touch drag, orbit and chase physics)
- **"Ask Sappy"** search on the About page, which ranks answers from `public/data.json` by keyword relevance and offers suggestion chips
- **Projects page** rendered from a data array, so adding a project is a one-entry change
- **Contact form** with client-side and server-side validation, a honeypot spam field, a client cooldown, and clear success and error messages
- **Accessibility**: semantic landmarks, form labels, visible keyboard focus, high-contrast text, and `prefers-reduced-motion` support
- **Intro loader** shown once per browser session

## Tech Stack

| Area | Tools |
| --- | --- |
| Front end | React 18, React Router 6, CSS (custom properties, grid, flexbox) |
| Tooling | Vite |
| Backend | One Node.js serverless function (`api/contact.js`) |
| Hosting | Vercel |
| Icons and fonts | Font Awesome, Google Fonts (Albert Sans, Fira Code) |

## Project Structure

```
.
├── index.html              # Vite entry HTML
├── vite.config.mjs
├── vercel.json             # SPA rewrite (keeps /api routes working)
├── package.json
├── api/
│   └── contact.js          # Serverless function: validates and forwards to Discord
├── public/
│   ├── data.json           # Knowledge base for "Ask Sappy"
│   └── favicon.svg
└── src/
    ├── main.jsx            # App entry and router
    ├── App.jsx             # Route definitions
    ├── components/
    │   └── Layout.jsx      # Loader, navigation, mobile menu
    ├── pages/
    │   ├── Home.jsx
    │   ├── About.jsx
    │   ├── Projects.jsx
    │   ├── Contact.jsx
    │   └── Journey.jsx
    ├── hooks/
    │   └── useTitle.js     # Sets the document title per page
    └── styles/
        ├── style.css       # Shared styles
        └── journey.css     # Journey-only styles
```

## Getting Started

**Requirements:** Node.js 18 or newer.

```bash
git clone https://github.com/sappyray663/portfolio.git
cd portfolio
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`. The contact form needs the serverless function, which `npm run dev` does not run. To test it locally, use the [Vercel CLI](https://vercel.com/docs/cli) instead:

```bash
npm i -g vercel
vercel dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Configuration

The contact form posts to `/api/contact`, which forwards messages to a Discord channel. The webhook URL is an environment variable and is never shipped to the browser.

1. In Discord, open **Server Settings → Integrations → Webhooks** and create a webhook.
2. In Vercel, open **Project → Settings → Environment Variables** and add:

   | Name | Value |
   | --- | --- |
   | `DISCORD_WEBHOOK_URL` | your webhook URL |

3. Redeploy.

For local development with `vercel dev`, put the same variable in a `.env` file. It is already listed in `.gitignore`.

> Never commit a webhook URL or any API key. If one is exposed, delete it and create a new one.

## Deployment

1. Push the repository to GitHub.
2. Import it in [Vercel](https://vercel.com/new). The Vite preset is detected automatically.
3. Add the `DISCORD_WEBHOOK_URL` environment variable and deploy.

`vercel.json` rewrites every non-API path to `index.html`, so direct links such as `/about` keep working after a refresh.

## Customizing

**Add a project:** add an object to the `PROJECTS` array in `src/pages/Projects.jsx`:

```js
{
  name: 'Project Name',
  icon: 'fa-laptop-code',          // any Font Awesome solid icon
  description: 'One-sentence summary.',
  tech: ['React', 'CSS'],
  repo: 'https://github.com/sappyray663/repo-name',
}
```

**Teach "Ask Sappy":** add an entry to `public/data.json`:

```json
{
  "id": "stack-frontend",
  "topic": "Frontend Skills",
  "text": "The answer shown to the visitor.",
  "keywords": ["html", "css", "javascript"]
}
```

Matches in `keywords` count most, followed by `topic`, then `text`.

## Roadmap

- Screenshots and live-demo links on each project card
- A dev notes section for tutorials and project retrospectives
- Full-stack projects, as the learning path on the Journey page progresses

## Author

**Saptashwa Ray**
[GitHub](https://github.com/sappyray663) · [LinkedIn](https://www.linkedin.com/in/saptashwa-ray-b9799134a/)

Feedback and collaboration are welcome. Reach out through the contact form on the site.
