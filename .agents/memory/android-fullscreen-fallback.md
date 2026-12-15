---
name: Android fullscreen fallback
description: Orientation-lock denial behavior for the chapter video player on mobile browsers.
---

When landscape orientation locking is denied on a portrait phone, exit native fullscreen before applying a rotated in-page fullscreen fallback. A browser's fullscreen top layer can retain viewport styles that prevent the fullscreen element from rotating with CSS. Keep the same video iframe mounted while switching between native fullscreen, the rotated fallback, and the details panel. Re-evaluate the fallback when the viewport changes so manual rotation returns the view to normal landscape sizing.

**Why:** Mobile-emulated Chromium showed that the fullscreen element's transform remained ineffective while it was in the browser fullscreen top layer; the same rotation worked after returning to the page layer. Replacing the iframe would interrupt playback.

**How to apply:** Use the user-activated app fullscreen control to request fullscreen and lock landscape. If locking fails while portrait, exit native fullscreen and apply the rotated fallback; clear its rotation when a resize or orientation event reports landscape. Verify separately on physical Android devices when available.