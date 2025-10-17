// Webhook configuration
const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || 'https://your-webhook-endpoint.com/api/jarvis';

export interface WebhookRequest {
  transcript: string;
  timestamp: string;
  userId?: string;
}

export interface WebhookResponse {
  success: boolean;
  message: string;
  audioUrl?: string;
  error?: string;
}

/**
 * Send transcribed message to webhook endpoint
 * The webhook should process the message and return Jarvis's response
 */
export async function sendToWebhook(transcript: string): Promise<WebhookResponse> {
  try {
    const request: WebhookRequest = {
      transcript,
      timestamp: new Date().toISOString(),
      userId: 'user-' + Date.now(), // In production, use actual user ID
    };

    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`Webhook request failed: ${response.statusText}`);
    }

    const data: WebhookResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Webhook error:', error);
    return {
      success: false,
      message: 'Failed to communicate with Jarvis. Please try again.',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Mock webhook response for testing without a backend
 * Remove this in production and use actual webhook
 */
export async function mockWebhookResponse(transcript: string): Promise<WebhookResponse> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Generate mock responses based on input
  const lowerTranscript = transcript.toLowerCase();
  
  let message = '';
  
  if (lowerTranscript.includes('weather')) {
    message = "Good day, sir. The weather is currently 72°F with clear skies. Perfect conditions for outdoor activities.";
  } else if (lowerTranscript.includes('time')) {
    const time = new Date().toLocaleTimeString();
    message = `The current time is ${time}, sir.`;
  } else if (lowerTranscript.includes('hello') || lowerTranscript.includes('hi')) {
    message = "Hello, sir. How may I assist you today?";
  } else if (lowerTranscript.includes('thank')) {
    message = "You're welcome, sir. Always at your service.";
  } else {
    message = `I heard you say: "${transcript}". I'm processing your request, sir.`;
  }

  return {
    success: true,
    message,
  };
}

