ARK EVENTS PWA | v1.02.0 — Universal Install
================================================
GitHub Pages: https://arkncube.github.io/ark-events-pwa/

Optional shell upgrade for the updated Login.html + Code.gs.
Keep the existing GitHub Pages repository and URL. Upload the CONTENTS of
this folder, replacing index.html, sw.js, manifest.webmanifest and other
shell files as needed (including icons). Do not nest a second folder.
The manifest id is deliberately unchanged to preserve installed app identity.
config.json retains your supplied Apps Script /exec URL and settings.
If the Apps Script deployment URL changes, update config.json's appUrl.

Install using the portal's Install App button. It opens the GitHub URL
with ?install=1. The shell uses the browser's install prompt when available,
otherwise it shows Menu / Share / Add to Home Screen / Add to Dock guidance.
A browser cannot silently install an app or guarantee install support.
No APK or app-store downloads are needed for this PWA.

The shell caches its own static files and config only. Staff/account data
and bookings still require the internet. Cross-origin Apps Script is not
cached by the shell. An optional previous install may need a refresh/close
and reopen to receive the new service worker. Existing SW caches belonging
to other apps are not deleted.

Direct GitHub Pages link: https://arkncube.github.io/ark-events-pwa/
Apps Script doGet must return the Login HTML file and keep ALLOWALL
for embedding. Use the existing deployment, edit to a new version.
