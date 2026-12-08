# Royal Islamic Double Wedding Digital Invitation

A lightweight, responsive static wedding invitation celebrating the weddings of **Jeena & Muhammed Romeez** and **Muhammed Rashid & Safa Fathima** on **Sunday, 03 January 2027 (25 Rajab 1448)** at **New Castle Auditorium, Kozhikode**.

## Folder Structure

```text
double-wedding-invitation/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── curtain.js
│   ├── music.js
│   ├── countdown.js
│   └── main.js
├── assets/
│   ├── images/
│   │   ├── backgrounds/
│   │   │   └── royal-emerald-backdrop.jpg
│   │   └── decorations/
│   │       ├── islamic-pattern.svg
│   │       └── royal-divider.svg
│   └── music/
│       └── royal-arabic-wedding.wav
└── README.md
```

## Replacing the Background Music

To use a custom Arabic wedding track (e.g. an `.mp3` file):
1. Copy your audio file into `assets/music/`.
2. Update the `<source>` inside `<audio id="wedding-audio">` in `index.html`, for example:
   ```html
   <audio id="wedding-audio" loop preload="auto">
     <source src="assets/music/your-song.mp3" type="audio/mpeg">
   </audio>
   ```
3. If the audio file is removed or missing, the invitation continues working cleanly and labels the music button accordingly without console errors.

## Hosting / Sharing

Since this is a pure static HTML/CSS/JS website, you can deploy the `double-wedding-invitation` folder directly to Netlify, Cloudflare Pages, Vercel, or GitHub Pages and share the public URL via WhatsApp.
