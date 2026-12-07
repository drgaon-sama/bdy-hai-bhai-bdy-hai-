# Romantic Interactive Birthday Surprise Website

A static, mobile-first, romantic digital scrapbook and birthday surprise experience built with **HTML5, CSS3, and Vanilla JavaScript (ES6+)**—designed specifically for free hosting on **GitHub Pages**.

## Features

- **7-Step Guided Birthday Experience:**
  1. **3D Animated Gift Box** with lid-opening reveal
  2. **Interactive Birthday Cake** with flickering candles, slice-cutting animation, and confetti
  3. **5-Segment Surprise Wheel** with accurate pointer selection and surprise popups
  4. **Wax-Sealed Love Letter** with envelope animation, floating petals, and vintage stationery
  5. **Polaroid Photo Memories** with subtle tilts, captions, and full-screen lightbox viewer
  6. **Personal Voice Note Player** with animated waveform, progress scrubber, and background music ducking
  7. **Cinematic Birthday Finale** with animated fireworks and replay option
- **Dual Modes:**
  - **Recipient Mode (`index.html`):** Clean, distraction-free romantic experience.
  - **Creator Mode (`index.html?mode=creator`):** Visual dashboard to customize text, photos, wheel surprises, and export `birthday-config.js` or JSON.

---

## Step-by-Step Setup & GitHub Pages Deployment

### 1. Create a GitHub Repository
1. Sign in to [GitHub](https://github.com) and click **New repository** (`+` icon in the top-right corner).
2. Name your repository (for example, `happy-birthday`).
3. Choose **Public** (required for free GitHub Pages on standard accounts) and click **Create repository**.

### 2. Upload the Project Files
1. On your new repository page, click **uploading an existing file**.
2. Drag and drop the entire contents of `birthday-surprise/` (`index.html`, `birthday-config.js`, `README.md`, `css/`, `js/`, and `assets/`), preserving the folder structure.
3. Click **Commit changes**.

### 3. Add Your Personal Photographs
1. Place your favorite photos inside:
   ```text
   assets/images/photos/
   ```
2. Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp` (both portrait and landscape photos are automatically framed).
3. Update the `photos` list in `birthday-config.js` (or via Creator Mode) so each `filename` matches your uploaded file names (e.g., `photo-1.jpg`).

### 4. Add Background Music
1. Choose a soft instrumental or romantic MP3 track.
2. Rename it to `background-music.mp3` and place it inside:
   ```text
   assets/audio/background-music.mp3
   ```

### 5. Add Your Voice Recording
1. Record a personal birthday voice message on your phone or computer and export/convert it as an `.mp3` file.
2. Rename it to `voice-note.mp3` and place it inside:
   ```text
   assets/audio/voice-note.mp3
   ```

### 6. Edit `birthday-config.js` Directly
Open `birthday-config.js` in any text editor (or directly on GitHub via the pencil icon) to customize:
- `recipientName` (automatically replaces every `{NAME}` placeholder)
- `welcomeMessage` & `birthdayMessage`
- `wheelSurprises` (5 custom titles & descriptions)
- `letterHeading`, `letterBody`, & `letterSignoff`
- `photos` (filenames and captions)
- `finalMessage` & `signature`

### 7. Access Creator Mode
To edit visually with a live preview:
1. Open your site with `?mode=creator` appended to the URL:
   - Locally: `http://localhost:8000/index.html?mode=creator` (use a local static server like VS Code Live Server or `python3 -m http.server` so ES modules load properly)
   - Live on GitHub Pages: `https://YOUR_USERNAME.github.io/YOUR_REPO/index.html?mode=creator`
2. Edit any text, photo entry, or wheel surprise and click **Live Preview Experience** to test it.

### 8. Export & Apply Configuration Changes
> **Important Note on Static Hosting:** GitHub Pages serves static files and cannot write changes directly back to your repository from the browser.

1. Inside Creator Mode, click **Download birthday-config.js** (or **Export JSON**).
2. Replace the existing `birthday-config.js` file in your project folder or GitHub repository with the downloaded file.
3. Commit and push the updated `birthday-config.js` to GitHub.

### 9. Enable GitHub Pages
1. In your GitHub repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **Deploy from a branch**.
3. Under **Branch**, select `main` and `/ (root)`, then click **Save**.

### 10. Obtain Your Shareable Website URL
1. Wait 1–2 minutes for GitHub Pages to finish deploying.
2. Refresh **Settings → Pages** to see your live URL:
   ```text
   https://YOUR_USERNAME.github.io/YOUR_REPO/
   ```
3. Share that clean link (without `?mode=creator`) with your special person!
