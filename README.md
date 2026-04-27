# MDM — Malm Digital Marketing

Showcase website for MDM, the digital marketing arm of Malm & Co. Static HTML/CSS/JS — no frameworks, no build step, no cost.

## Deploy to GitHub Pages

1. Create a new GitHub repo (e.g. `mdm`)
2. Push all files in this folder to the repo root:
   ```bash
   cd path/to/mdm
   git init
   git add .
   git commit -m "Initial deploy"
   git remote add origin https://github.com/malmco/mdm.git
   git push -u origin main
   ```
3. In the repo on GitHub: **Settings → Pages → Source → Deploy from branch → main / root**
4. Site goes live at `https://malmco.github.io/mdm/` within ~60 seconds

## Add a custom domain later

1. Buy a domain (Namecheap, Cloudflare Registrar, etc.)
2. Add your domain to the `CNAME` file (one line, no `https://`):
   ```
   mdm.se
   ```
3. At your DNS provider, add:
   - `A` records pointing to GitHub Pages IPs:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
   - Or a `CNAME` record: `www → malmco.github.io`
4. In GitHub repo Settings → Pages → Custom domain → enter your domain
5. Tick **Enforce HTTPS** once it propagates (up to 48 hours)
6. Update all `malmco.github.io/mdm/` URLs in `index.html`, `sitemap.xml`, and `robots.txt` to your new domain

## Update content

- **Edit copy**: open `index.html` and find the relevant `<section>`. All text is plain HTML.
- **Add a case study**: duplicate the `.case-study` block in the `#results` section and fill in real numbers.
- **Change accent colour**: edit `--accent` in `css/style.css` (one variable controls everything).
- **Update contact email**: search for `malmdigitalmarketing.mdm@gmail.com` — appears in `index.html` (×2) and `js/main.js` (×1).
- **Add Google Analytics / Umami**: paste the tracking snippet just before `</head>` in `index.html`.

## File structure

```
mdm/
├── index.html        ← entire site (single-page)
├── css/style.css     ← all styling
├── js/main.js        ← nav, scroll animations, form
├── assets/
│   ├── favicon.svg   ← browser tab icon
│   └── og-image.svg  ← social share image (convert to PNG for best compatibility)
├── robots.txt        ← allows all crawlers, links sitemap
├── sitemap.xml       ← single URL for now; add pages as site grows
├── CNAME             ← fill in when custom domain is ready
└── README.md         ← this file
```

## Performance checklist

- [ ] Lighthouse score 95+ (run via Chrome DevTools → Lighthouse)
- [ ] Test on real mobile device
- [ ] Verify contact form sends correctly (mailto opens mail client)
- [ ] Submit sitemap to Google Search Console once live
- [ ] Add site to Google Search Console property
