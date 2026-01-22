# mazo.live (static fan hub)

This is a fast, one-page interactive landing page for DJ MaZo.
You edit **content.json** (links + embeds + text) — no coding.

## Edit links & embeds
Open `content.json` and replace:
- YouTube URL: `embeds.youtube[0].url`
- SoundCloud URL: `embeds.soundcloud[0].url`
- Social links in `links[]`

Save → refresh the site.

## Deploy (recommended: Vercel)
1) Create a GitHub repo and upload these files:
   - index.html
   - style.css
   - script.js
   - content.json

2) Vercel → New Project → import the repo → Deploy.

3) Add your domain: `mazo.live`
   - Vercel will show DNS records (A / CNAME) to add in your domain registrar.

## Alternative deploy (Netlify)
Drag & drop the folder in Netlify.

## Notes
- YouTube embedding uses the video ID automatically.
- SoundCloud embeds any track/playlist link.
