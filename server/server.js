import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { OpenAI } from 'openai';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `You are a senior software engineer. Analyze the given error and respond strictly in this JSON format:
{
  "explanation": "Simple explanation (easy to understand)",
  "rootCause": "Technical reason",
  "fixSteps": ["step 1", "step 2", "step 3", ...],
  "prevention": ["tip 1", "tip 2", "tip 3", ...],
  "language": "detected programming language or 'unknown'"
}

Keep answers concise, structured, and practical. Return ONLY valid JSON, no markdown or extra text.`;

// Validate input
function validateInput(error) {
  if (!error || typeof error !== 'string') {
    return { valid: false, message: 'Error input must be a non-empty string' };
  }
  if (error.trim().length < 5) {
    return { valid: false, message: 'Error message must be at least 5 characters' };
  }
  if (error.length > 10000) {
    return { valid: false, message: 'Error message exceeds maximum length' };
  }
  return { valid: true };
}

app.post('/analyze', async (req, res) => {
  try {
    const { error } = req.body;

    const validation = validateInput(error);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.message });
    }

    const message = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPT,
        },
        {
          role: 'user',
          content: error,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const responseText = message.choices[0].message.content;
    
    let analysisData;
    try {
      analysisData = JSON.parse(responseText);
    } catch {
      return res.status(500).json({ 
        error: 'Failed to parse AI response',
        details: responseText 
      });
    }

    res.json({
      success: true,
      data: analysisData,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error analyzing:', error.message);
    
    if (error.message.includes('API key')) {
      return res.status(401).json({ error: 'OpenAI API key is missing or invalid' });
    }
    
    if (error.message.includes('rate limit')) {
      return res.status(429).json({ error: 'Rate limit exceeded. Please try again later.' });
    }

    res.status(500).json({ 
      error: 'Failed to analyze error',
      message: error.message 
    });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`TraceIQ Server running on http://localhost:${port}`);
  console.log(`API endpoint: http://localhost:${port}/analyze`);
});
