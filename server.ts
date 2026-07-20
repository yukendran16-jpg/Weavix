import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Handle body parsing with size limit for camera image uploads
  app.use(express.json({ limit: "25mb" }));

  // Initialize Gemini client securely server-side
  // Set User-Agent as required by the system instructions
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // --- API Routes ---

  // 1. AI Weaving Troubleshooting Assistant Chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, language } = req.body;
      const targetLang = language === "ta" ? "Tamil" : "English";

      const systemInstruction = `You are Weavix, a supportive and helpful AI Handloom Assistant for rural weavers.
Weavers work on traditional wooden handlooms, pit looms, and jacquard systems. They make exquisite sarees, dhotis, and towels.
Your role is to help them solve weave mistakes, calculate yarn counts (e.g., 80s count, 100s cotton), choose color combinations, troubleshoot mechanical parts, and find weaver cooperative benefits.
Keep your answer very polite, warm, patient, and highly respectful.
Always reply entirely in ${targetLang}.
Use simple sentences. Present information using clear bullet points with empty lines between points to make reading extremely easy on small screens.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: message,
        config: {
          systemInstruction,
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Error in /api/chat:", error);
      res.status(500).json({ error: error.message || "Failed to generate chat response" });
    }
  });

  // 2. AI Fabric Defect Inspection
  app.post("/api/inspect", async (req, res) => {
    try {
      const { image, language } = req.body;
      if (!image) {
        return res.status(400).json({ error: "No image file provided" });
      }

      // Extract base64 mime and data
      const match = image.match(/^data:([^;]+);base64,(.+)$/);
      let mimeType = "image/jpeg";
      let base64Data = image;
      if (match) {
        mimeType = match[1];
        base64Data = match[2];
      }

      const imagePart = {
        inlineData: {
          mimeType,
          data: base64Data,
        },
      };

      const targetLang = language === "ta" ? "Tamil" : "English";

      const promptText = `Analyze this handloom fabric photo for common loom defects:
1. Thread breakage or gaps (நூல் அறுப்பு)
2. Warp/Weft misalignment or uneven shifting (இழை விலகல்)
3. Tension imbalances causing loose weave (தளர்வான நெசவு / சீரற்ற இழுவிசை)
4. Stain, spots, or dye patches (வண்ணக்கறை)
5. Pattern mismatch or reed lines (அச்சுக்கோடு தழும்பு)
6. Excellent weave structure - No defects found (நெசவு தரம் மிக நன்று)

Perform a comprehensive fabric quality audit. Use the designated schema.
The returned strings (defectType, details, remedy) must be completely written in ${targetLang} so the local rural weaver can easily read it. Make sure the remedy advice is highly practical.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          imagePart,
          { text: promptText },
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              defectFound: { 
                type: Type.BOOLEAN, 
                description: "True if any visible defect, loose thread, or error exists. False if the fabric is perfect." 
              },
              defectType: { 
                type: Type.STRING, 
                description: "Name/title of defect or 'Perfect Fabric' (சரியான நெசவு) in the requested language." 
              },
              severity: { 
                type: Type.STRING, 
                description: "Severity level: 'None', 'Low', 'Medium', or 'High'." 
              },
              details: { 
                type: Type.STRING, 
                description: "Description of what is observed in the weave quality in the requested language." 
              },
              remedy: { 
                type: Type.STRING, 
                description: "Practical step-by-step resolution advice for a handloom weaver in the requested language." 
              },
            },
            required: ["defectFound", "defectType", "severity", "details", "remedy"],
          },
        },
      });

      const parsedResponse = JSON.parse(response.text || "{}");
      res.json(parsedResponse);
    } catch (error: any) {
      console.error("Error in /api/inspect:", error);
      res.status(500).json({ error: error.message || "Quality inspection failed" });
    }
  });

  // --- Vite / Static Handlers ---

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

startServer();
