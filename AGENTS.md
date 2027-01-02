<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Use the connected GitHub account AphelionMX (hola@aphelion.mx) for repository writes. The user chose the agency account over iscmrcd. Keep any local author identity scoped to the operation or worktree, not global Git settings.
- Keep the home banner's scroll-responsive wave field in a canvas component, with its light/dark palette in global CSS; this maintains a consistent visual while honoring reduced motion.
- Centralize Meta initialization, permission and deduplication in src/lib/pixel.ts. Initial and router PageViews share trackPageView's pathname guard; language/query-only changes do not create extra views.
- English lives under /en and Spanish owns the clean URL. The mapping is only in src/lib/lang-url.ts: a router rewrite turns /en/x into the internal search `lang`, so routes are declared once and never contain /en. Old ?lang=en URLs redirect 301 in src/server.ts; do not emit ?lang links.
- English titles (60 characters) and descriptions (160) for posts are checked by src/lib/blog-seo-en.test.ts; a longer headline needs an entry in src/lib/blog-seo-en.ts.
- Treat route search as the language source of truth and emit language-switch hrefs preserving query/hash; this keeps SSR, history and no-JavaScript navigation consistent.
- Localize JSON-LD page references centrally in buildHead with the canonical URL helper, preserving organization/provider/publisher/media identities; this prevents canonical and graph drift across routes.
- Every blog post ships with cover art: add it to scripts/blog-covers/covers.json, run scripts/blog-covers/generate.py (and again with --english), then set `cover: true`.
- The client survey is /encuesta in Spanish and /survey in English (EN_ALIASES in src/lib/lang-url.ts, never /en/encuesta). Its questions, order and conditions live only in src/lib/survey-data.ts and everything industry-specific in src/lib/survey-industries.ts; never offer an option that does not fit the chosen industry. Read docs/encuesta-flujo.md first, keep field and option ids stable, and run bun scripts/survey-flow.mjs after changing them.
