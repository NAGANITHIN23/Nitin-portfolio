# Naga Nitin Narra Portfolio

Static, scroll-driven personal portfolio for Naga Nitin Narra. The site uses vanilla HTML, CSS, and JavaScript, with a generated editorial portrait asset in `assets/editorial-avatar.png`.

## Files

- `index.html` - single-page portfolio structure
- `style.css` - dark editorial visual system, responsive layout, cursor, animations
- `main.js` - scroll snap interactions, particles, skill ticker, project switcher, timeline state
- `chatbot.js` - portfolio assistant UI with local fallback answers and optional proxy endpoint support
- `assets/editorial-avatar.png` - generated visual asset for the about section

## Run Locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy on Vercel

This is a static site. In Vercel, use:

- Framework Preset: `Other`
- Build Command: leave empty
- Output Directory: `.`

With the Vercel CLI:

```bash
vercel
vercel --prod
```

## Optional Claude Proxy

Do not put an Anthropic API key in browser JavaScript. To connect a real Claude-backed assistant, create a small serverless or backend endpoint that accepts:

```json
{
  "system": "...",
  "message": "...",
  "history": []
}
```

Return:

```json
{
  "reply": "..."
}
```

Then define this before `chatbot.js` loads:

```html
<script>
  window.PORTFOLIO_CHAT_ENDPOINT = "https://your-domain.example/chat";
</script>
```

Without that endpoint, the chatbot uses local portfolio-aware responses.
