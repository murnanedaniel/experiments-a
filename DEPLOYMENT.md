# GitHub Pages Deployment Setup

This repository is configured to automatically deploy experiments to GitHub Pages.

## Initial Setup

To enable GitHub Pages deployment for this repository:

1. Go to your repository settings on GitHub
2. Navigate to **Pages** (under "Code and automation")
3. Under "Build and deployment":
   - **Source**: Select "GitHub Actions"
   - (The workflow will handle the rest)

## Custom Domain Configuration

If you want to use a custom domain (e.g., `danielmurnane.com`):

1. In GitHub repository settings → Pages:
   - Add your custom domain: `danielmurnane.com`
   - Enable "Enforce HTTPS"

2. In your DNS provider (Cloudflare, etc.):
   - Add a `CNAME` record pointing to `<your-username>.github.io`
   - Or use A records pointing to GitHub's IPs (see [GitHub docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site))

## Deployment Structure

The GitHub Actions workflow creates this structure:

```
_site/
├── index.html (root - redirects to experiments)
└── experiments/
    ├── index.html (experiments listing)
    └── empires-timeline-visual/
        ├── index.html
        └── data.js
```

This means experiments are accessible at:
- `<domain>/experiments/empires-timeline-visual/`
- `<domain>/experiments/` (index of all experiments)

## Adding New Experiments

To add a new experiment to the deployment:

1. Create your experiment in a subdirectory (e.g., `my-experiment/`)
2. Edit `.github/workflows/deploy-pages.yml`
3. Add a copy step in the "Build site structure" section:
   ```bash
   cp -r my-experiment/ _site/experiments/my-experiment/
   ```
4. Add a link in the experiments index page generation

## Workflow Triggers

The deployment runs automatically:
- On every push to `main`
- Manually via the "Actions" tab (workflow_dispatch)

## Troubleshooting

- **404 errors**: Ensure GitHub Pages is enabled and set to "GitHub Actions" source
- **Custom domain not working**: Check DNS settings and allow 24-48 hours for propagation
- **Deployment fails**: Check the Actions tab for error logs
- **Assets not loading**: Ensure all paths are relative (no leading `/`)
