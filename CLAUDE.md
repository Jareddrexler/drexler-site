# Drexler Private Aviation website
Static site for a private jet charter broker (not an air carrier). Files: index.html, css/app.css, js/app.js, js/logo.js, images/.

## Run
python3 -m http.server 8000, then open http://localhost:8000

## Works only inside the claude.ai artifact (needs a real backend here)
The code calls claude.use("user"|"db"|"assets"|"downloads"). Without it:
photo uploads, publishing empty legs, saved quotes and the owner-only Quote Builder are unavailable.
Sign-in is a browser-only (localStorage) prototype, not real accounts.

## Before launch
- Replace info@yourdomain.com and the placeholder phone number (+1 800 555-0190).
- Keep the broker disclaimer.
- Confirm rights to every photo in images/ (the banner shows tail number OK-RBJ, another operator's aircraft).
- Footer may still say "Drexler Aviation"; decide on one name.

## Design
White background, black text, Inter font. Photo banner with a dark fade behind the headline, quote bar below it.
