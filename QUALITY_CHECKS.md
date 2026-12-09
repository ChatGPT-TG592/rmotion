# Quality Checks & CI Pipeline

## Local Commands

```bash
# HTML validation
npm run validate:html

# Accessibility audit (axe-core)
npm run test:a11y

# End-to-end browser tests (Playwright)
npm run test:e2e

# Lighthouse CI (performance, a11y, best-practices, SEO)
npm run lighthouse

# Link checking
npm run check:links
```

## CI Pipeline (`.github/workflows/quality-pipeline.yml`)

Runs on every PR and push to `main`:

| Job | Tool | Purpose |
|-----|------|---------|
| `html-validate` | html-validate | HTML5 conformance |
| `accessibility` | axe-core + Puppeteer | WCAG 2.1 AA compliance |
| `playwright` | Playwright | Browser E2E: routing, forms, focus, keyboard |
| `lighthouse` | Lighthouse CI | Performance ≥ 0.8, A11y ≥ 0.9, Best Practices ≥ 0.8, SEO ≥ 0.8 |
| `link-check` | linkinator | No broken internal/external links |
| `security` | Trivy | Dependency vulnerabilities, unpinned CDN warnings |

## Scope

Quality findings and implementation status are tracked in:

- `QUALITY_AUDIT.md`
- `QUALITY_ROADMAP.md`
- GitHub issue #5

## Thresholds (Lighthouse CI)

- **Performance**: ≥ 0.80
- **Accessibility**: ≥ 0.90
- **Best Practices**: ≥ 0.80
- **SEO**: ≥ 0.80

Failing any threshold blocks the PR.