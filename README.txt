ARK EVENTS UNIVERSAL PWA | Version 1.03.0
========================================
English Edition

PUBLIC APP URL
https://arkncube.github.io/ark-events-pwa/

WHAT'S NEW
- Entire PWA shell, manifest, installation guide and offline page in English.
- Premium, accessible side menu with Install App, Refresh and Open in Browser.
- Removed the top-bar adjustment controls, stored offset logic and config option.
  The embedded portal is displayed at its normal size, including browser/Google
  notices. Any old device-specific offset is ignored.
- Native browser install prompt when available; manual installation instructions
  otherwise. No separate Android/iPhone selector.
- Online/offline status, recovery notice and a redesigned offline page.
- Versioned service-worker cache and update notification. No forced reload while
  a user is filling out a booking or registration form.

DEPLOYMENT
1. Back up the existing GitHub repository.
2. Extract the ZIP. Upload the files and icons directory to the ROOT of the
   existing ark-events-pwa GitHub Pages repository; replace the matching files.
   Do not create an extra nested directory.
3. Commit your changes and wait for GitHub Pages to finish deploying.
4. Open the existing public URL and refresh once. On already installed apps,
   use the side menu's Refresh option when the update notification appears,
   or close and reopen the app. Browser caching may delay the update.
5. Verify the menu footer shows v1.03.0.

CONFIGURATION
The supplied Apps Script /exec URL, Google Sites URL, and WhatsApp settings
are preserved. If your Apps Script deployment URL changes, edit appUrl in
config.json to the correct HTTPS /exec URL. The PWA app ID, scope, and start
URL are unchanged to preserve existing app identity.
The Apps Script doGet must allow iframe embedding (XFrameOptionsMode.ALLOWALL).
No Apps Script or database changes are included in this ZIP.

INSTALLATION
1. From the ARK Events portal, choose Install App, then Open Install Page.
2. On the PWA page, tap the orange three-dot button on the right side.
3. Choose Install App (the menu label is now in English).
4. Confirm the browser installation prompt. If no prompt is available, open
   the browser menu or Share menu, and use Install App / Add to Home Screen /
   Add to Dock, as supported by your browser.
5. Access ARK Events from the app icon on your home screen or desktop.

If the previous portal guide refers to the menu option in Malayalam, update
that label to "Install App" to match this English PWA release.

IMPORTANT
The ZIP contains the GitHub-hosted PWA wrapper only. The language of the
embedded Apps Script portal is controlled separately by its own HTML.
Installation support depends on the device and browser. A browser cannot
silently install an app. The service worker caches the PWA shell and config,
not staff/account records or booking data from Apps Script. An internet
connection is required to use the live portal.

FILES
index.html
offline.html
sw.js
manifest.webmanifest
config.json
icons/
README.txt
