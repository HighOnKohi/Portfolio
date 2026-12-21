# Portfolio

A React portfolio built with Vite and designed to deploy as a static site on GitHub Pages. The frosted, translucent panels use CSS backdrop filters and gracefully fall back to a solid surface in browsers without support.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; the deployable site is written to `dist`.

## Personalize

Update the sample name, biography, location, skills, project descriptions and URLs, and contact/social links in `src/App.jsx`. Update the page title and description in `index.html`. Replace the placeholder initials in the header/footer with your own.

## Contact form

The contact form uses [Formspree](https://formspree.io/), which handles email delivery and spam filtering for this static site. Its free plan currently allows 50 submissions per month.

1. Create a Formspree account and a form for `vincent.marcial.gutierrez@gmail.com`, then verify the recipient address.
2. Copy the form endpoint (for example, `https://formspree.io/f/your-form-id`).
3. In the GitHub repository, open **Settings → Secrets and variables → Actions → Variables** and add a repository variable named `VITE_FORMSPREE_ENDPOINT` with that endpoint as its value. This endpoint is public by design; do not put a private API key in the site.
4. To test locally, copy `.env.example` to `.env` and set `VITE_FORMSPREE_ENDPOINT` to the same endpoint. Restart the dev server after changing the value.

Push to `main` or run the Pages workflow manually to publish the configured form. Until an endpoint is configured, the form stays disabled and the email link remains available.

## Publish on GitHub Pages

Push this project to a GitHub repository on the `main` branch. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**. The workflow at `.github/workflows/deploy.yml` builds the Vite app and deploys it whenever you push to `main`.
