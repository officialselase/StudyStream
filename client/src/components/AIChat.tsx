import { useState } from "react";
import { Bot, Send, User, Sparkles } from "lucide-react";

interface ChatMessage {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
}

interface AIChatProps {
  className?: string;
  isCompact?: boolean;
}

const AIChat = ({ className = "", isCompact = false }: AIChatProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      content: "Hello! I'm your AI cancer support assistant. I'm here to help answer questions about cancer care, treatments, and provide support. What would you like to know?",
      sender: "ai",
      timestamp: new Date(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const examplePrompts = [
    "What are common side effects of chemotherapy?",
    "Where can I find cancer screening in Ghana?",
    "How can I manage treatment anxiety?",
    "Tell me about support groups"
  ];

  const sendMessage = async (message?: string) => {
    const messageToSend = message || inputMessage.trim();
    if (!messageToSend) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: messageToSend,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      // Simulate AI response delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Generate AI response
      const aiResponse = generateAIResponse(messageToSend);
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        sender: "ai",
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('chemo') || lowerMessage.includes('side effect')) {
      return `Chemotherapy can cause various side effects, though everyone's experience is different. Common ones include:

• Fatigue and weakness
• Nausea and vomiting  
• Hair loss
• Changes in blood counts
• Increased infection risk
• Mouth sores

Your medical team can help manage these effects. Always discuss concerns with your oncologist.`;
    }

    if (lowerMessage.includes('screening') || lowerMessage.includes('ghana')) {
      return "In Ghana, you can find cancer screening at major facilities like Korle-Bu Teaching Hospital, 37 Military Hospital, and several private clinics. The Ghana Health Service also runs community programs. I recommend calling ahead to confirm services and requirements.";
    }

    if (lowerMessage.includes('anxiety') || lowerMessage.includes('stress') || lowerMessage.includes('manage')) {
      return "Managing treatment anxiety is important for your wellbeing. Try these strategies:\n\n• Deep breathing and meditation\n• Gentle exercise (as approved by your doctor)\n• Connecting with support groups\n• Talking with counselors\n• Maintaining favorite activities\n• Staying connected with loved ones\n\nMany find that connecting with others helps significantly.";
    }

    if (lowerMessage.includes('support') || lowerMessage.includes('group')) {
      return "Ghana has several support resources:\n\n• Ghana Cancer Society - advocacy and programs\n• Hospital-based support groups\n• Online communities like our forum\n• Community and faith-based meetings\n• National Cancer Control Programme resources\n\nFor specific locations and times, contact these organizations or ask at your treatment center.";
    }

    return "Thank you for your question. While I provide general information about cancer topics, please discuss specific medical concerns with your healthcare provider. What else would you like to know about cancer support or care?";
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg ${isCompact ? 'h-96' : 'min-h-[500px]'} flex flex-col ${className}`}>
      {/* Chat Header */}
      <div className="border-b border-slate-200 p-4">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mr-3">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 flex items-center">
              AI Cancer Assistant
              <Sparkles className="w-4 h-4 ml-2 text-accent-500" />
            </h3>
            <p className="text-sm text-slate-500">Available 24/7 for support</p>
          </div>
          <div className="ml-auto">
            <div className="flex items-center text-sm text-green-600">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              Online
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className={`flex-1 p-4 overflow-y-auto ${isCompact ? 'max-h-64' : 'max-h-80'}`}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start ${message.sender === 'user' ? 'justify-end' : ''} mb-4`}
            >
              {message.sender === 'ai' && (
                <div className="w-8 h-8 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mr-3 flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}

              <div
                className={`rounded-2xl p-3 max-w-sm ${
                  message.sender === 'user'
                    ? 'bg-primary-500 text-white rounded-tr-md'
                    : 'bg-slate-100 rounded-tl-md'
                }`}
              >
                <p className={`${message.sender === 'user' ? 'text-white' : 'text-slate-800'} whitespace-pre-line text-sm`}>
                  {message.content}
                </p>
                <span
                  className={`text-xs mt-1 block ${
                    message.sender === 'user' ? 'text-primary-100' : 'text-slate-500'
                  }`}
                >
                  {message.timestamp.toLocaleTimeString()}
                </span>
              </div>

              {message.sender === 'user' && (
                <div className="w-8 h-8 bg-primary-100 rounded-xl flex items-center justify-center ml-3 flex-shrink-0">
                  <User className="w-4 h-4 text-primary-600" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl flex items-center justify-center mr-3 flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-slate-100 rounded-2xl rounded-tl-md p-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Example Prompts and Input */}
      <div className="border-t border-slate-200 p-4">
        {!isCompact && (
          <>
            <h4 className="text-sm font-semibold text-slate-700 mb-3">Try asking:</h4>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {examplePrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => sendMessage(prompt)}
                  className="text-left p-2 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors duration-200 text-xs"
                >
                  "{prompt}"
                </button>
              ))}
            </div>
          </>
        )}

        {/* Message Input */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Ask about cancer support, treatments, or resources..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 text-sm"
            disabled={isLoading}
          />
          <button
            onClick={() => sendMessage()}
            disabled={isLoading || !inputMessage.trim()}
            className="px-4 py-2 bg-accent-500 text-white rounded-xl hover:bg-accent-600 transition-colors duration-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;