ARK EVENTS PWA  |  Version 1.01.0
=================================
Site: https://script.google.com/macros/s/AKfycbwi0iLzXFq3q7aF1_qu42vnN0rZhA7nWypqX4_eL7HcF-FH5Cucb2zQ68GXg7RpyRmAqw/exec

ഫയലുകൾ
  index.html            ആപ്പ് ഷെൽ (Google Site ഉള്ളിൽ തുറക്കും)
  manifest.webmanifest  ആപ്പ് പേര്, ഐക്കൺ, നിറം, version
  sw.js                 Service Worker (offline + install)
  offline.html          ഇന്റർനെറ്റ് ഇല്ലാത്തപ്പോൾ കാണിക്കുന്ന പേജ്
  icons/                ലോഗോ ഐക്കണുകൾ

പ്രധാനം: Google Sites-ൽ manifest / service worker ചേർക്കാൻ പറ്റില്ല.
അതുകൊണ്ട് ഈ ഫോൾഡർ HTTPS ഉള്ള ഒരു ഹോസ്റ്റിൽ അപ്‌ലോഡ് ചെയ്യണം
(ഫയലുകൾ ഹോസ്റ്റിന്റെ root-ൽ വരണം). സൗജന്യ ഓപ്ഷനുകൾ:
  1) Netlify Drop  -> app.netlify.com/drop  (ഫോൾഡർ drag & drop)
  2) GitHub Pages  -> repo ഉണ്ടാക്കി ഫയലുകൾ upload, Settings > Pages
  3) Cloudflare Pages / Firebase Hosting
അപ്‌ലോഡ് കഴിഞ്ഞ് കിട്ടുന്ന https ലിങ്ക് തുറന്നാൽ ഇൻസ്റ്റാൾ ചെയ്യാം.

ഇൻസ്റ്റാൾ ചെയ്യുന്ന വിധം
  Android (Chrome)  : "Install" ബട്ടൺ / മെനു > Install app
  iPhone (Safari)   : Share > Add to Home Screen
  Windows (Chrome/Edge): അഡ്രസ് ബാറിലെ Install ഐക്കൺ > Install

Version മാറ്റുമ്പോൾ: sw.js-ലെ VERSION, manifest-ലെ "version",
index.html-ലെ VERSION എന്നിവ ഒരേ നമ്പർ ആക്കുക.

config.json (URL / ക്രമീകരണങ്ങൾ മാറ്റാൻ)
  appUrl        Apps Script web app URL (മാറിയാൽ ഇവിടെ മാത്രം മാറ്റുക)
  mode          "embed" = ആപ്പിനുള്ളിൽ തുറക്കും | "redirect" = Google Site നേരിട്ട് തുറക്കും
  bannerHeight  മുകളിലെ "created by a Google Apps Script user" ബാർ മറയ്ക്കാനുള്ള px (0 = മറയ്ക്കില്ല)
  whatsapp      enabled: true ആക്കിയാൽ WhatsApp ബട്ടൺ കാണിക്കും
Apps Script-ൽ doGet-ൽ .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL) വേണം.
