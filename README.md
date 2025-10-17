# Jarvis Voice Agent

A sleek, futuristic voice agent interface for interacting with AI using voice commands. Built with React, Tailwind CSS, and ElevenLabs API.

## Features

- 🎤 **Voice Input**: Real-time speech recognition using Web Speech API
- 🔊 **Voice Output**: Natural text-to-speech using ElevenLabs API
- 💬 **Chat Interface**: Clean, modern chat display with message history
- 🎨 **Futuristic UI**: Dark theme with cyan accents and animated visualizations
- 🔗 **Webhook Integration**: Send transcribed messages to custom webhook endpoints
- 📱 **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Voice Recognition**: Web Speech API (Chrome/Edge)
- **Text-to-Speech**: ElevenLabs API
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- Modern browser with Web Speech API support (Chrome or Edge recommended)
- ElevenLabs API key (optional, for high-quality voice synthesis)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Configure environment variables (see Configuration section below)

4. Start the development server:
   ```bash
   pnpm dev
   ```

5. Open your browser to `http://localhost:3000`

## Configuration

### ElevenLabs API (Optional)

To enable high-quality voice synthesis with ElevenLabs:

1. Sign up at [ElevenLabs](https://elevenlabs.io/)
2. Get your API key from the dashboard
3. Add the API key to your environment variables:
   - `VITE_ELEVENLABS_API_KEY`: Your ElevenLabs API key
   - `VITE_ELEVENLABS_VOICE_ID`: (Optional) Custom voice ID from ElevenLabs voice library

**Note**: If ElevenLabs is not configured, the app will fall back to the browser's built-in speech synthesis.

### Webhook Configuration

To connect Jarvis to your backend:

1. Set up a webhook endpoint that accepts POST requests with this format:
   ```json
   {
     "transcript": "user's spoken message",
     "timestamp": "2025-01-01T00:00:00.000Z",
     "userId": "user-123"
   }
   ```

2. Your webhook should return a response in this format:
   ```json
   {
     "success": true,
     "message": "Jarvis's response text",
     "audioUrl": "optional-pre-generated-audio-url"
   }
   ```

3. Configure the webhook URL:
   - `VITE_WEBHOOK_URL`: Your webhook endpoint URL

**Note**: The app currently uses a mock webhook for testing. Replace `mockWebhookResponse` with `sendToWebhook` in `Home.tsx` to use your actual webhook.

## Usage

1. **Start Speaking**: Click the central microphone button
2. **Speak Your Command**: The app will transcribe your speech in real-time
3. **Stop Recording**: Click the button again to stop and process
4. **Receive Response**: Jarvis will respond with both text and voice

### Example Commands

- "Hello Jarvis, what's the weather like today?"
- "What time is it?"
- "Thank you, Jarvis"

## Project Structure

```
client/
├── src/
│   ├── components/     # Reusable UI components (shadcn/ui)
│   ├── hooks/          # Custom React hooks
│   │   └── useVoiceRecording.ts  # Voice recording hook
│   ├── lib/            # Utility functions
│   │   ├── elevenlabs.ts         # ElevenLabs integration
│   │   └── webhook.ts            # Webhook communication
│   ├── pages/          # Page components
│   │   └── Home.tsx              # Main Jarvis interface
│   ├── types/          # TypeScript type definitions
│   │   └── speech-recognition.d.ts
│   └── index.css       # Global styles and theme
```

## Customization

### Theme Colors

Edit `client/src/index.css` to customize the color scheme. The current theme uses cyan/teal accents for a futuristic look.

### Voice Settings

Modify the voice settings in `client/src/lib/elevenlabs.ts`:
- `stability`: Voice consistency (0-1)
- `similarity_boost`: Voice clarity (0-1)

### Animations

Custom animations are defined in `client/src/index.css`:
- `animate-pulse-ring`: Pulsing effect for the voice visualizer
- `animate-rotate`: Rotating outer ring

## Browser Compatibility

- ✅ **Chrome/Edge**: Full support (Web Speech API + all features)
- ⚠️ **Firefox**: Limited support (no Web Speech API, uses fallback)
- ⚠️ **Safari**: Limited support (no Web Speech API, uses fallback)

## Deployment

Build for production:

```bash
pnpm build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

## Troubleshooting

### Microphone Not Working

- Check browser permissions for microphone access
- Ensure you're using HTTPS (required for Web Speech API)
- Try Chrome or Edge browsers

### No Voice Output

- Check that ElevenLabs API key is configured correctly
- Verify your browser supports audio playback
- Check browser console for errors

### Webhook Errors

- Verify webhook URL is correct and accessible
- Check webhook response format matches expected structure
- Review browser console and network tab for details

## License

MIT

## Credits

- UI Design inspired by Marvel's Jarvis interface
- Built with [React](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/), and [shadcn/ui](https://ui.shadcn.com/)
- Voice synthesis powered by [ElevenLabs](https://elevenlabs.io/)

