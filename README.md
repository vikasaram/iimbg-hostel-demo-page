# IIM Bodh Gaya — Hostel & Student Accommodation Page

A standalone, dependency-free (pure HTML/CSS/JS) page ready to be attached to
the main iimbg.ac.in website.

## Folder Structure
```
iimbg-hostel/
├── index.html                 ← the page itself
├── .htaccess                  ← security headers (Apache hosting)
├── nginx-security-headers.conf← security headers (Nginx hosting)
├── assets/
│   ├── css/style.css
│   ├── js/
│   │   ├── hostels-data.js    ← EDIT HERE to add/rename hostels
│   │   └── main.js
│   └── media/
│       ├── video/             ← hero background video (hostel-bg.mp4 + poster.jpg)
│       └── images/
│           ├── patel/
│           ├── tilak/
│           ├── azad/
│           ├── atri/
│           ├── ashoka/
│           ├── aryabhatta/
│           ├── bhaskara/
│           ├── gargi/
│           └── siang/
```

## Adding Photos (auto-reflect — no code edits needed)
Drop photos into the matching hostel folder under `assets/media/images/<hostel>/`
named exactly:
```
photo1.jpg
photo2.jpg
photo3.jpg
...
photo8.jpg
```
(`.jpg`, `.jpeg`, `.png`, `.webp` all work; you can mix extensions). The page
checks which files exist and displays them automatically — refresh the page,
no rebuild or code change required. Up to 8 photos per hostel by default
(change `MAX_PHOTOS_PER_HOSTEL` in `hostels-data.js` to allow more).

## Adding the Background Video
Place a single video file at:
```
assets/media/video/hostel-bg.mp4
assets/media/video/poster.jpg   (a fallback still frame)
```
Keep it under ~15MB and silent (it autoplays muted, per browser policy).

## Adding/Editing a Hostel
Open `assets/js/hostels-data.js` — each hostel is one object:
```js
{ id: 'patel', name: 'Patel Hostel', folder: 'patel', tag: 'New Hostel Block 1', blurb: '...' }
```
To add a 10th hostel: add a new object here AND create a matching folder under
`assets/media/images/`.

## Integrating into the main iimbg.ac.in site
This page was built to visually match the institute's existing navy/maroon +
serif-heading identity, so it can be integrated in either of these ways:

1. **As a standalone page** (simplest): upload the whole `iimbg-hostel/` folder
   to the server (e.g. as `/hostel/`) and link to it from the main site's
   navigation ("Students" → "Hostel & Accommodation").
2. **As a WordPress page** (iimbg.ac.in appears to run WordPress): create a new
   Page, switch to the block editor's "Custom HTML" block (or a Page Template
   with `page-hostel.php`), and paste the contents of `index.html`'s `<body>`
   into it, then enqueue `style.css` / `main.js` / `hostels-data.js` via the
   theme's `functions.php`. Send this to your web team/IT along with this
   README — they'll know which of the two fits their setup.

## Security Notes
- No inline third-party scripts, no analytics/tracking, no cookies, and no
  external font/script origins beyond Google Fonts (which only serves static
  font files).
- A strict Content-Security-Policy is set both via `<meta>` tag in
  `index.html` (works regardless of server) **and** via `.htaccess` /
  `nginx-security-headers.conf` (stronger, enforced at the HTTP header level —
  use whichever matches the live server).
- No forms, no data collection, no localStorage/sessionStorage usage — so
  there is no user data to leak.
- `X-Frame-Options` / `frame-ancestors` prevent the page from being embedded
  in a malicious iframe (clickjacking protection).
- If IT integrates this into WordPress, ask them to confirm the CSP doesn't
  conflict with existing theme/plugin scripts — WordPress admin-ajax and
  plugin scripts may need extra `script-src` allowances.

## Browser Support
Modern evergreen browsers (Chrome, Edge, Firefox, Safari — last 2 versions).
No build step, no npm install required — just open `index.html` or deploy
the folder as-is.
