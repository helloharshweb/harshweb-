# Harsh — Interactive Portfolio (`×͜× harsh`)

Self-contained static portfolio built with vanilla HTML, CSS, and JavaScript — no build tools or external dependencies required. All fonts, relit character poses, stickers, and project thumbnails are included locally.

## Folder Structure

```text
harsh-portfolio/
├── index.html                        # Markup for 4-act scroll narrative, modals & stickers
├── css/
│   └── styles.css                    # Design tokens (#050505, #f0e5c4, #2f8bff, #5cc8ff) & responsive styles
├── js/
│   └── main.js                       # Scroll choreography, draggable sticker, cursor trail, filters & form logic
├── fonts/
│   ├── press-start-2p.woff2          # Display pixel font
│   └── silkscreen.woff2              # UI pixel font
└── assets/
    ├── pose_1_mask.webp              # Act 1 hero pose (blue/cyan rim-lit)
    ├── pose_2_laptop_open.webp       # Act 2 laptop open pose
    ├── pose_3_laptop_type.webp       # Act 2 laptop typing pose
    ├── pose_4_standing.webp          # Act 3 standing pose
    ├── pose_5_skate_jump.webp        # Act 3 skateboard ollie pose
    ├── pose_6_skate_ride.webp        # Act 3 skateboard ride pose
    ├── sticker_astral.webp           # Draggable floating sticker
    └── projects/
        ├── project-nova.webp
        ├── project-aria.webp
        ├── project-cadence.webp
        ├── project-fitloop.webp
        ├── project-brew.webp
        ├── project-vision.webp
        ├── work-salad-home.webp
        ├── work-salad-story.webp
        └── work-gallery3d.webp
```

## Run Locally

Serve the folder with any static server (recommended so local `.woff2` fonts load cleanly without `file://` restrictions):

```bash
# Python
python3 -m http.server 8000

# or Node.js
npx serve .
```

Then open `http://localhost:8000` in your browser.

## Deploy

Upload the entire `harsh-portfolio/` folder directly to GitHub Pages, Netlify, Vercel, or Cloudflare Pages — no build step needed.

## Keyboard Shortcuts

- `1`–`4` — Jump to Acts 1–4 (`Hero`, `Expertise`, `About`, `Contact`)
- `P` — Toggle the Featured Projects (`01–09`) modal
- `Esc` — Close open modals

## Contact Form Note

The Act 4 inquiry form stores submissions locally in `localStorage` under the key `harsh-dev-inquiries-v1`. Update the submit handler in `js/main.js` to wire it to a backend endpoint (e.g., Formspree, Resend, or Supabase).
