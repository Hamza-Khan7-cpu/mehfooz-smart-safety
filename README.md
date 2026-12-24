# MEHFOOZ — Smart Safety Network

A responsive hackathon front-end prototype for the Public Safety challenge track.

## Run locally
Open `index.html` in a browser. For best results, use VS Code Live Server or run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Publish
### Netlify (quickest)
1. Open https://app.netlify.com/drop
2. Drag the entire `mehfooz_smart_safety` folder (or upload the ZIP after extracting it).
3. Wait for deployment and copy the generated public URL.

### GitHub Pages
1. Create a GitHub repository and upload all three files.
2. Open Settings → Pages.
3. Select Deploy from a branch, choose `main` and `/root`, then Save.
4. Copy the published URL when GitHub Pages finishes.

## Important prototype limitations
- SOS is a simulated user-interface flow. It does NOT contact emergency services.
- Reports are held in browser memory and are not sent to authorities or a server.
- Trusted contacts are temporary and are not notified.
- Map pins are illustrative sample data around Karachi, not verified incidents or safety assessments.
- Map tiles use OpenStreetMap and Leaflet is loaded from public CDNs, so an internet connection is required.
- Before real-world deployment, add a secure backend, authentication, moderation, verified emergency-service integrations, privacy/security review, and clear operational procedures.
