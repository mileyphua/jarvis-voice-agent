import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mic, MicOff, Volume2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useVoiceRecording } from "@/hooks/useVoiceRecording";
import { mockWebhookResponse } from "@/lib/webhook";
import { speakText } from "@/lib/elevenlabs";
import { toast } from "sonner";

interface Message {
  id: string;
  type: "user" | "jarvis";
  content: string;
  timestamp: Date;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { isRecording, transcript, startRecording, stopRecording, error } = useVoiceRecording();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleVoiceInput = async () => {
    if (isRecording) {
      // Stop recording and process
      stopRecording();
      
      // Wait a bit for final transcript
      setTimeout(async () => {
        if (transcript.trim()) {
          await processTranscript(transcript);
        }
      }, 500);
    } else {
      // Start recording
      await startRecording();
    }
  };

  const processTranscript = async (text: string) => {
    setIsProcessing(true);

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);

    try {
      // Send to webhook (using mock for now)
      const response = await mockWebhookResponse(text);

      if (response.success && response.message) {
        // Add Jarvis response
        const jarvisMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: "jarvis",
          content: response.message,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, jarvisMessage]);

        // Speak the response
        setIsSpeaking(true);
        try {
          await speakText(response.message);
        } catch (err) {
          console.error('Speech error:', err);
        } finally {
          setIsSpeaking(false);
        }
      } else {
        toast.error(response.error || 'Failed to get response from Jarvis');
      }
    } catch (err) {
      console.error('Processing error:', err);
      toast.error('An error occurred while processing your request');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.03),transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      {/* Header */}
      <header className="relative z-10 border-b border-primary/20 backdrop-blur-sm">
        <div className="container py-4">
          <h1 className="text-2xl font-bold text-primary tracking-wider">JARVIS</h1>
          <p className="text-xs text-muted-foreground mt-1">Just A Rather Very Intelligent System</p>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-4">
        {/* Central voice visualizer */}
        <div className="relative mb-8">
          {/* Outer rotating ring */}
          <div className={`absolute inset-0 rounded-full border-2 border-primary/30 ${isRecording ? 'animate-rotate' : ''}`} style={{ width: '280px', height: '280px', left: '-40px', top: '-40px' }}>
            <div className="absolute top-0 left-1/2 w-2 h-2 bg-primary rounded-full -translate-x-1/2" />
            <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-primary rounded-full -translate-x-1/2" />
            <div className="absolute left-0 top-1/2 w-2 h-2 bg-primary rounded-full -translate-y-1/2" />
            <div className="absolute right-0 top-1/2 w-2 h-2 bg-primary rounded-full -translate-y-1/2" />
          </div>

          {/* Middle pulse ring */}
          <div className={`absolute inset-0 rounded-full border border-primary/50 ${isRecording ? 'animate-pulse-ring' : ''}`} style={{ width: '220px', height: '220px', left: '-10px', top: '-10px' }} />

          {/* Central button */}
          <Button
            onClick={handleVoiceInput}
            disabled={isProcessing || isSpeaking}
            className={`relative w-48 h-48 rounded-full transition-all duration-300 ${
              isRecording
                ? 'bg-primary/20 border-2 border-primary shadow-[0_0_30px_rgba(0,255,255,0.5)]'
                : 'bg-card border border-primary/30 hover:border-primary/60 hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]'
            }`}
          >
            <div className="flex flex-col items-center gap-2">
              {isSpeaking ? (
                <Volume2 className="w-12 h-12 text-primary animate-pulse" />
              ) : isRecording ? (
                <MicOff className="w-12 h-12 text-primary animate-pulse" />
              ) : (
                <Mic className="w-12 h-12 text-primary" />
              )}
              <span className="text-sm text-primary font-medium">
                {isSpeaking ? 'Speaking...' : isProcessing ? 'Processing...' : isRecording ? 'Listening...' : 'Tap to Speak'}
              </span>
            </div>
          </Button>

          {/* Inner grid pattern */}
          <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none" style={{ width: '200px', height: '200px' }}>
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
          </div>
        </div>

        {/* Live transcript display */}
        {isRecording && transcript && (
          <div className="mb-4 px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg max-w-2xl">
            <p className="text-sm text-primary/80 italic">{transcript}</p>
          </div>
        )}

        {/* Status indicator */}
        <div className="flex items-center gap-2 mb-8">
          <div className={`w-2 h-2 rounded-full ${isRecording || isSpeaking ? 'bg-primary animate-pulse' : 'bg-primary/30'}`} />
          <span className="text-sm text-muted-foreground">
            {isSpeaking ? 'Speaking' : isRecording ? 'Recording' : isProcessing ? 'Processing' : 'Ready'}
          </span>
        </div>

        {/* Messages container */}
        {messages.length > 0 && (
          <Card className="w-full max-w-2xl max-h-96 overflow-y-auto bg-card/50 backdrop-blur-sm border-primary/20">
            <div className="p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.type === 'user'
                        ? 'bg-primary/20 border border-primary/30 text-foreground'
                        : 'bg-accent/50 border border-primary/20 text-foreground'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-primary">
                        {message.type === 'user' ? 'YOU' : 'JARVIS'}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {message.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-sm">{message.content}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </Card>
        )}

        {/* Instructions */}
        {messages.length === 0 && (
          <div className="mt-8 text-center max-w-md">
            <p className="text-sm text-muted-foreground">
              Click the microphone button and speak your command. Jarvis will listen, process your request, and respond with voice.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-primary/20 backdrop-blur-sm">
        <div className="container py-4 text-center">
          <p className="text-xs text-muted-foreground">
            Powered by ElevenLabs Voice AI • Speak naturally to interact
          </p>
        </div>
      </footer>
    </div>
  );
}

