import { useState } from "react";
import { Bot, Send, User, AlertTriangle } from "lucide-react";

interface ChatMessage {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
}

const AIAssistant = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      content: "Hello! I'm here to help answer your cancer-related questions. You can ask me about symptoms, treatments, coping strategies, or local resources in Ghana. What would you like to know?",
      sender: "ai",
      timestamp: new Date(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const examplePrompts = [
    "What are common side effects of chemotherapy?",
    "Where can I find cancer screening centers in Accra?",
    "How can I manage stress during treatment?",
    "What support groups are available in Ghana?"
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
      await new Promise(resolve => setTimeout(resolve, 2000));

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
      return `Chemotherapy can cause various side effects, though not everyone experiences all of them. Common side effects include:

• Fatigue and weakness
• Nausea and vomiting  
• Hair loss
• Decreased blood cell counts
• Increased infection risk
• Mouth sores
• Changes in appetite

Remember that your medical team can help manage these effects with medications and supportive care. Always discuss any concerns with your oncologist.`;
    }

    if (lowerMessage.includes('screening') || lowerMessage.includes('accra')) {
      return "In Accra, you can find cancer screening at Korle-Bu Teaching Hospital, 37 Military Hospital, and several private facilities. The Ghana Health Service also runs community screening programs. For specific appointments and services, I recommend calling ahead to confirm availability and requirements.";
    }

    if (lowerMessage.includes('stress') || lowerMessage.includes('manage')) {
      return "Managing stress during treatment is important for your overall well-being. Consider these strategies:\n\n• Practice meditation or deep breathing exercises\n• Engage in gentle exercise as approved by your doctor\n• Join support groups to connect with others\n• Talk with counselors or therapists\n• Maintain hobbies and activities you enjoy\n• Stay connected with family and friends\n\nMany find that connecting with others who understand their experience helps significantly.";
    }

    if (lowerMessage.includes('support') || lowerMessage.includes('group')) {
      return "Ghana has several support resources available:\n\n• Ghana Cancer Society - provides advocacy and support programs\n• Hospital-based support groups at major medical centers\n• Online communities like this platform\n• Local churches and community centers often host support meetings\n• The National Cancer Control Programme offers resources\n\nFor specific locations and meeting times, I recommend contacting these organizations directly or asking at your treatment center.";
    }

    return "Thank you for your question. While I can provide general information about cancer-related topics, I'd recommend discussing specific medical concerns with your healthcare provider. Is there a particular aspect of cancer care or support you'd like to know more about?";
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Bot className="w-8 h-8 text-accent-600" />
        </div>
        <h1 className="text-4xl font-bold text-slate-800 mb-4">AI Cancer Support Assistant</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Get instant, reliable answers to your cancer-related questions. Available 24/7 to provide information and support.
        </p>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-xl mb-8">
        <div className="flex">
          <div className="flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-semibold text-amber-800 mb-2">Important Notice</h3>
            <p className="text-amber-700 text-sm">
              AI responses are for informational purposes only and do not constitute medical advice. This AI cannot replace consultation with qualified healthcare professionals. Always seek professional medical advice for health-related decisions.
            </p>
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="bg-white rounded-2xl shadow-lg min-h-[600px] flex flex-col">
        {/* Chat Header */}
        <div className="border-b border-slate-200 p-6">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-accent-100 rounded-xl flex items-center justify-center mr-4">
              <Bot className="w-5 h-5 text-accent-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Cancer Support AI</h3>
              <p className="text-sm text-slate-500">Ready to help with your questions</p>
            </div>
            <div className="ml-auto">
              <div className="flex items-center text-sm text-green-600">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Online
              </div>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-6 overflow-y-auto max-h-96">
          <div className="space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start ${message.sender === 'user' ? 'justify-end' : ''} mb-6`}
              >
                {message.sender === 'ai' && (
                  <div className="w-8 h-8 bg-accent-100 rounded-xl flex items-center justify-center mr-3 flex-shrink-0">
                    <Bot className="w-4 h-4 text-accent-600" />
                  </div>
                )}

                <div
                  className={`rounded-2xl p-4 max-w-lg ${
                    message.sender === 'user'
                      ? 'bg-primary-500 text-white rounded-tr-md'
                      : 'bg-slate-100 rounded-tl-md'
                  }`}
                >
                  <p className={`${message.sender === 'user' ? 'text-white' : 'text-slate-800'} whitespace-pre-line`}>
                    {message.content}
                  </p>
                  <span
                    className={`text-xs mt-2 block ${
                      message.sender === 'user' ? 'text-primary-100' : 'text-slate-500'
                    }`}
                  >
                    {message.sender === 'user' ? 'You' : 'AI Assistant'} • {message.timestamp.toLocaleTimeString()}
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
              <div className="flex items-start mb-6">
                <div className="w-8 h-8 bg-accent-100 rounded-xl flex items-center justify-center mr-3 flex-shrink-0">
                  <Bot className="w-4 h-4 text-accent-600" />
                </div>
                <div className="bg-slate-100 rounded-2xl rounded-tl-md p-4">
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
        <div className="border-t border-slate-200 p-6">
          <h4 className="text-sm font-semibold text-slate-700 mb-4">Try asking about:</h4>
          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            {examplePrompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => sendMessage(prompt)}
                className="text-left p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors duration-200 text-sm"
              >
                "{prompt}"
              </button>
            ))}
          </div>

          {/* Message Input */}
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Type your question here..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              disabled={isLoading}
            />
            <button
              onClick={() => sendMessage()}
              disabled={isLoading || !inputMessage.trim()}
              className="px-6 py-3 bg-accent-500 text-white rounded-xl hover:bg-accent-600 transition-colors duration-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
