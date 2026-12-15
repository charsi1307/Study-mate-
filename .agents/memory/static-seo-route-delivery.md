---
name: Static SEO route delivery
description: Replit static deployment rewrite behavior for route-specific metadata in a client-rendered app.
---

For a static SPA that needs clean URLs with route-specific metadata in the initial HTML, generate an HTML entry for each known public route and add an exact rewrite to that file. Keep the SPA catch-all as the final rewrite so unknown routes still reach the app's not-found screen.

**Why:** Replit static rewrites use the first matching rule; if a rewrite target is missing, the request fails rather than falling through to another rule. Nested route files alone may not be served for clean URLs.

**How to apply:** Add exact rules for `robots.txt`, `sitemap.xml`, and each generated page before the final `/*` to `/index.html` fallback. Keep the route list and generated sitemap sourced from the same content data.
