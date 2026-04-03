# TraceIQ - AI-Powered Debugging Assistant

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm
- OpenAI API key

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Add your OpenAI API key to `.env`:
```
OPENAI_API_KEY=sk-your-key-here
PORT=5000
```

5. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file (optional, if not using default API URL):
```bash
VITE_API_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm run dev
```

The app will run on `http://localhost:3000`

### Building for Production

**Frontend:**
```bash
cd client
npm run build
```

**Output:** Files will be in `client/dist/`

### API Endpoint Reference

**POST /analyze**

Request:
```json
{
  "error": "Your error message or stack trace"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "explanation": "...",
    "rootCause": "...",
    "fixSteps": ["...", "..."],
    "prevention": ["...", "..."],
    "language": "javascript"
  },
  "timestamp": "2024-..."
}
```

### Features

✅ AI-powered error analysis
✅ 4-section structured output
✅ Programming language detection
✅ Code syntax highlighting
✅ Copy-to-clipboard functionality
✅ Local analysis history (localStorage)
✅ Glassmorphism UI design
✅ Dark mode by default
✅ Responsive design (mobile & desktop)
✅ Production-ready error handling

### Environment Variables

**Server (.env):**
- `OPENAI_API_KEY` - Your OpenAI API key
- `PORT` - Server port (default: 5000)

**Client (.env.local):**
- `VITE_API_URL` - Backend API URL (default: http://localhost:5000)

### Troubleshooting

**"API key is missing or invalid"**
- Check your `.env` file has the correct OpenAI API key

**"Failed to parse AI response"**
- This usually indicates an issue with the OpenAI API response format
- Verify your API key has access to the GPT-4o API

**CORS errors**
- Make sure the server is running on the correct port
- Check `VITE_API_URL` matches your server URL

**Port already in use**
- Change the PORT in server `.env`
- Change the port in client `vite.config.js`

### Project Structure

```
TraceIQ/
├── server/
│   ├── server.js           # Express server
│   ├── package.json        # Server dependencies
│   └── .env.example        # Environment template
│
└── client/
    ├── src/
    │   ├── components/     # React components
    │   ├── App.jsx        # Main app component
    │   ├── main.jsx       # Entry point
    │   └── index.css      # Global styles
    ├── package.json       # Client dependencies
    ├── vite.config.js     # Vite configuration
    ├── tailwind.config.js # Tailwind CSS config
    └── .env.example       # Environment template
```

### Performance Tips

1. **Caching**: Results are cached in localStorage for quick re-access
2. **Lazy loading**: Code blocks are rendered efficiently
3. **Optimized styles**: Tailwind CSS with purge enabled
4. **API efficiency**: Input validation before sending to OpenAI

### Security Notes

- Never commit `.env` files with real API keys
- API keys are server-side only - frontend never sees them
- Input validation on both frontend and backend
- CORS is enabled for development - configure for production

### Next Steps

1. Deploy server to Heroku, Railway, or similar
2. Deploy frontend to Vercel, Netlify, or similar
3. Update `VITE_API_URL` to production backend URL
4. Set environment variables in production platform

### Support

For OpenAI API documentation: https://platform.openai.com/docs/api-reference
For React documentation: https://react.dev/
For Tailwind CSS documentation: https://tailwindcss.com/docs
