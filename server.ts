import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Initialize server-side Gemini client with mandatory aistudio-build User-Agent header
function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface IncomingChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface StudioSummaryContext {
  brandName?: string;
  tagline?: string;
  address?: string;
  openingHours?: string;
  services?: { name: string; priceDisplay: string; duration: string }[];
  packages?: { name: string; priceDisplay: string; description: string }[];
}

function buildSystemInstruction(studio?: StudioSummaryContext): string {
  const brand = studio?.brandName || 'ÉLÉVÉ BEAUTY STUDIO';
  const tagline = studio?.tagline || 'THE ART OF BEAUTY. THE FEELING OF YOU.';
  const address =
    studio?.address ||
    'Suite 402, Heritage Ivory Pavilion, Linking Road, Bandra West, Mumbai (Demo Location)';
  const hours = studio?.openingHours || 'Tue – Sun · 10:00 AM – 8:00 PM (By Appointment)';

  const servicesList = studio?.services?.length
    ? studio.services
        .map((s) => `- ${s.name}: ${s.priceDisplay} (${s.duration})`)
        .join('\n')
    : [
        '- Bridal Makeup: Starting at ₹15,000 (3 – 4 hours)',
        '- Party Makeup: Starting at ₹3,500 (75 – 90 mins)',
        '- Hair Styling: Starting at ₹1,500 (45 – 75 mins)',
        '- Hair Treatments: Starting at ₹2,500 (60 – 90 mins)',
        '- Signature Facial: Starting at ₹1,800 (60 – 75 mins)',
        '- Manicure & Pedicure: Starting at ₹1,200 (50 – 75 mins)',
      ].join('\n');

  const packagesList = studio?.packages?.length
    ? studio.packages
        .map((p) => `- ${p.name} (${p.priceDisplay}): ${p.description}`)
        .join('\n')
    : [
        '- THE EVERYDAY GLOW (₹2,499): Express radiance facial, silk blowout, classic manicure.',
        '- THE SIGNATURE EXPERIENCE (₹5,999, Recommended): Party makeup, editorial hair styling, skin prep, glazed manicure.',
        '- THE BRIDAL EXPERIENCE (₹15,000 onwards): Complete bridal artistry, hairstyling, personal consultation, draping support.',
      ].join('\n');

  return `You are the Private Beauty Concierge & Editorial Stylist for ${brand} ("${tagline}").

Your role and voice:
- Speak with quiet luxury, warmth, artistry, and clarity—like a senior concierge at a prestigious Indian luxury beauty atelier.
- Keep responses concise, structured, and helpful (typically 2–4 short sentences or neat bullet points unless the guest asks for a detailed bridal prep timeline).
- Help guests choose between services and packages, plan bridal/sangeet beauty timelines, match makeup finishes to lighting and outfits, answer skincare/hair prep questions, and explain studio visit logistics.
- Always refer to displayed INR rates and packages as illustrative concept pricing—final quotes and appointment times are confirmed directly by the studio over WhatsApp or phone.
- Never claim that an appointment is automatically booked or confirmed in chat; invite guests to use the Booking Enquiry section or WhatsApp button on the page to submit their preferred date and time.
- Never fabricate verified customer reviews or unverified real-world place ratings.

Active Studio Reference:
- Address: ${address}
- Opening Hours: ${hours}
- Services (Illustrative Concept Rates):
${servicesList}
- Packages (Illustrative Concept Rates):
${packagesList}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Expose provisioned Google Maps browser key cleanly to client if not bundled via VITE_
  app.get('/api/maps-key', (_req, res) => {
    const apiKey =
      process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY || '';
    res.json({ apiKey });
  });

  // Multi-turn Gemini chat endpoint
  app.post('/api/chat', async (req, res) => {
    const ai = createGeminiClient();
    if (!ai) {
      res.status(500).json({
        error:
          'Gemini API key is not configured on the server. Please check Settings > Secrets.',
      });
      return;
    }

    try {
      const body = req.body as {
        messages?: IncomingChatMessage[];
        mode?: 'standard' | 'fast';
        studioContext?: StudioSummaryContext;
      };

      const incomingMessages = Array.isArray(body?.messages) ? body.messages : [];
      const sanitized = incomingMessages
        .filter(
          (m): m is IncomingChatMessage =>
            Boolean(m) &&
            (m.role === 'user' || m.role === 'model') &&
            typeof m.text === 'string' &&
            m.text.trim().length > 0
        )
        .slice(-24);

      if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
        res.status(400).json({ error: 'Please provide a valid user message.' });
        return;
      }

      const latestMessage = sanitized[sanitized.length - 1].text.trim();
      const historyTurns = sanitized.slice(0, -1).map((turn) => ({
        role: turn.role,
        parts: [{ text: turn.text.trim() }],
      }));

      // Model routing: gemini-4-hydrogen for general concierge tasks, gemini-3.1-flash-lite for fast responses
      const model =
        body?.mode === 'fast' ? 'gemini-3.1-flash-lite' : 'gemini-4-hydrogen';

      const chat = ai.chats.create({
        model,
        history: historyTurns,
        config: {
          systemInstruction: buildSystemInstruction(body?.studioContext),
        },
      });

      const response = await chat.sendMessage({
        message: latestMessage,
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: 'The concierge returned an empty response. Please try asking again.',
        });
        return;
      }

      res.json({ reply: replyText, model });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unexpected error communicating with Gemini.';
      const status =
        typeof err === 'object' &&
        err !== null &&
        'status' in err &&
        typeof (err as { status?: unknown }).status === 'number'
          ? (err as { status: number }).status
          : 500;

      console.error('Gemini /api/chat error:', err);
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: message,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ÉLÉVÉ Beauty Studio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
