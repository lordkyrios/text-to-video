import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleAuth } from 'google-auth-library';
import textToSpeech from '@google-cloud/text-to-speech';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

const PORT = process.env.PORT || 8787;
const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT;
const LOCATION = process.env.GOOGLE_LOCATION || 'us-central1';
const VEO_MODEL = process.env.GOOGLE_VEO_MODEL || 'veo-3.0-generate-001';
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// Serve static files
app.use('/', express.static(path.join(__dirname, 'public')));

/**
 * Get an OAuth2 access token for Vertex AI publisher models (Veo)
 */
async function getAccessToken() {
  const auth = new GoogleAuth({
    scopes: ['https://www.googleapis.com/auth/cloud-platform'],
  });
  const client = await auth.getClient();
  const tokenResponse = await client.getAccessToken();
  if (!tokenResponse || !tokenResponse.token) {
    throw new Error('Unable to fetch Google access token');
  }
  return tokenResponse.token;
}

// Add remaining necessary methods and routes...

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
