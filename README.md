# AI Text to Video Generator (Veo 3 + TTS + Music)

This project is a minimal full-stack app to:
- Convert **text → video** with **Google Veo 3** (Vertex AI)  
- Add **voiceover (TTS)** and **music**  
- Generate **prompt ideas** for your videos  
- Mix everything in the **browser** using `ffmpeg.wasm`  
- Export MP4 you can upload anywhere

> Works on Windows 10 in a web browser. Backend is Node/Express.

--- 

## ✳️ What you get

- **/api/veo/text-to-video** → Calls Vertex AI Veo 3 (`predictLongRunning` + `fetchPredictOperation`) and returns an MP4 (base64).  
- **/api/tts** → Uses OpenAI Audio `v1/audio/speech` (models: `gpt-4o-mini-tts`, `tts-1`, or `tts-1-hd`) to synthesize a voiceover (MP3).  
- **/api/prompts** → Uses OpenAI Responses API to produce “cinematic” prompt options.
- **/public** → A single-page app that:
  - Sends your prompt to Veo 3
  - Lets you upload a music track (or skip)
  - Generates a voiceover from your script
  - **Merges** video + voiceover + (optional) music → MP4 via `ffmpeg.wasm`
  - Downloads the final result

--- 

## 🔐 Setup

1) **Google Cloud / Vertex AI (Veo 3)**  
   - Enable Vertex AI API and request Veo access if needed.  
   - Create/obtain service account credentials JSON.  
   - Ensure your project has access to a Veo 3 model ID (e.g. `veo-3.0-generate-001` or `veo-3.0-fast-generate-001`).  
   - Set environment vars (see `.env.example`).  
   - Docs: Veo model IDs and parameters are listed in the official reference.  

2) **OpenAI (for TTS + prompt ideas)**  
   - Create an API key.  
   - Set `OPENAI_API_KEY` in `.env`.  

3) **Install & run**

```bash
npm install
npm run dev
```
The server prints a local URL (default: `http://localhost:8787`). Open `public/index.html` directly in your browser **or** serve `/public` with any static server (e.g., `npx serve public`). The backend must be running for API routes.

--- 

## 🧪 Quick test

- Type a short prompt (e.g., “a slow-motion waterfall in golden hour, cinematic bokeh”).  
- Click **Generate with Veo**. Wait until the preview MP4 appears.  
- Paste a short script and click **Generate TTS** (or skip).  
- Optionally choose a background **music** file.  
- Click **Compose Final MP4** → downloads an MP4 mixed with your audio.

> Browser mixing uses `@ffmpeg/ffmpeg` from a CDN. First run can take ~20–40s to load the WASM core depending on your network/CPU.

--- 

## 🔧 Configure

Edit `.env`:

```ini
# Google Cloud / Vertex
GOOGLE_CLOUD_PROJECT=your-gcp-project-id
GOOGLE_LOCATION=us-central1
GOOGLE_VEO_MODEL=veo-3.0-generate-001
GOOGLE_APPLICATION_CREDENTIALS=./gcp-service-account.json

# OpenAI
OPENAI_API_KEY=sk-...

# Server
PORT=8787
```

Place your Google service account JSON at the project root (path above).

--- 

## ⚠️ Notes

- Veo 3 returns **8–10s** clips depending on model. If `generateAudio` is set, Veo may return native audio; the composer will still let you overlay your own VO/music.  
- If your project lacks permission for **people/child generation**, Veo may filter output (see Vertex safety docs).  
- Avoid putting API keys in client code. All calls here are server-side.  
- GitHub Pages can host `/public`, but **Node routes must run elsewhere** (VPS, Render, Vercel, Cloud Run).

--- 

## 📚 References

- **Veo on Vertex AI (models & REST)** – see model IDs (`veo-3.0-generate-001`, `veo-3.0-fast-generate-001`, preview IDs), parameters like `durationSeconds`, `generateAudio`, `resolution`, and polling via `fetchPredictOperation`.
- **Generate videos from text (guide)** – official how-to for text prompts with Veo.
- **Gemini/Gemini API (Veo 3 via Gemini API)** – alternative route to Veo 3 on the developer API.
- **OpenAI Audio TTS** – `/v1/audio/speech` for TTS (models `gpt-4o-mini-tts`, `tts-1`, `tts-1-hd`).

--- 

## 🛫 Ship it to GitHub

1. Create a repo (e.g., `ai-text-to-video-veo3`).  
2. Upload **everything** except your real `.env` & credentials. Commit `.env.example` instead.  
3. Deploy the server to Vercel/Render/Cloud Run.  
4. Point the **PUBLIC_API_BASE** in `public/app.js` to your deployed server origin if different from `http://localhost:8787`.

--- 

## 🧾 License

MIT. Use at your own risk.
