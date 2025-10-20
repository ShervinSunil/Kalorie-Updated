import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Send, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: number;
}

const getContextualResponse = (userMessage: string): string => {
  const msg = userMessage.toLowerCase();
  
  // Check for keywords and respond contextually
  if (msg.includes('tired') || msg.includes('exhausted')) {
    return "Rest is just as important as activity! Make sure you're getting enough sleep and recovery time. Your body needs it to perform at its best! 💤";
  }
  if (msg.includes('hungry') || msg.includes('craving')) {
    return "Cravings are normal! Try drinking water first, or have a healthy snack. Remember your goals, but also listen to your body! 🥗";
  }
  if (msg.includes('hard') || msg.includes('difficult') || msg.includes('struggle')) {
    return "I hear you - change isn't easy! But every challenge you face is making you stronger. Take it one day at a time, and celebrate small wins! 💪";
  }
  if (msg.includes('weight') || msg.includes('scale')) {
    return "Remember, the scale doesn't tell the whole story! Focus on how you feel, your energy levels, and non-scale victories too! 📊";
  }
  if (msg.includes('motivat') || msg.includes('inspire')) {
    return "Your commitment to tracking your nutrition shows real dedication! You're investing in yourself, and that's incredible! Keep that positive energy! ⚡";
  }
  if (msg.includes('thank')) {
    return "You're so welcome! Remember, I'm here whenever you need encouragement. You're doing great! 🌟";
  }
  if (msg.includes('cheat') || msg.includes('bad')) {
    return "There are no 'bad' foods - it's all about balance! One meal doesn't define your journey. Get back on track with your next meal! 🎯";
  }
  
  // Default motivational responses
  const responses = [
    "You're doing amazing! Every meal logged is a step toward your goals! 💪",
    "Keep up the great work! Consistency is key to success! 🌟",
    "Remember, progress isn't always linear. You're on the right path! 🎯",
    "Your dedication is inspiring! Keep pushing forward! 🚀",
    "Small steps lead to big changes. You've got this! ✨",
    "Believe in yourself! You're stronger than you think! 💚",
    "Every healthy choice matters. You're building great habits! 🌱",
    "Stay focused on your why. You're making it happen! 🔥",
    "You're not just changing your body, you're building discipline! 🏆",
    "Proud of you for showing up today! Keep going! 🌈"
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
};

const Chat = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi there! I'm here to support and motivate you on your fitness journey! How are you feeling today? 😊",
      sender: 'bot',
      timestamp: Date.now()
    }
  ]);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Add bot response after a short delay
    setTimeout(() => {
      const botResponse = getContextualResponse(inputText);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, botMessage]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 bg-background">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate('/dashboard')}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold gradient-accent bg-clip-text text-transparent flex items-center gap-2">
              <Sparkles className="h-7 w-7" />
              Motivational Chat
            </h1>
            <p className="text-muted-foreground">Get encouragement and support</p>
          </div>
        </div>

        {/* Chat Container */}
        <Card className="shadow-custom-lg h-[600px] flex flex-col">
          <CardHeader className="border-b">
            <CardTitle>Your Personal Motivator</CardTitle>
          </CardHeader>
          
          {/* Messages */}
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.sender === 'user'
                      ? 'gradient-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {new Date(message.timestamp).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>

          {/* Input */}
          <div className="border-t p-4">
            <div className="flex gap-2">
              <Input
                placeholder="Type your message..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <Button
                onClick={handleSendMessage}
                className="gradient-accent"
                disabled={!inputText.trim()}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Chat;
