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

- Keep homepage hero slideshow state local to the homepage and honor reduced-motion preferences so decorative animation never becomes a global behavior.

- Front-desk billing (/billing) is client-only with browser storage and pure rules in src/lib/bc8-billing.ts; move to Lovable Cloud before multi-device use.
- Keep course-specific editorial data in src/lib/bc8-course-enrichment.ts and render optional deep-dive sections and FAQs from the shared slug page, preserving existing fallback course content.
