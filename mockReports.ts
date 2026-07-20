import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Sparkles, User, HelpCircle, X, ChevronRight, Volume2, RefreshCw } from "lucide-react";
import { translations, LanguageType } from "../translations";

interface Props {
  language: LanguageType;
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: "user" | "bot";
  text: string;
}

export default function AIAssistant({ language, isOpen, onClose }: Props) {
  const t = translations[language];
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: language === "ta"
        ? "வணக்கம்! நான் வாவிக்ஸ் AI நெசவாளர் தோழன். நூல் எண்ணிக்கை, தறி பழுது மற்றும் அரசுத் திட்டங்கள் பற்றி உங்களுக்கு எவ்வாறு உதவட்டும்?"
        : "Vanakkam! I am your Weavix AI Assistant. How can I help you with yarn counts, loom adjustments, or government weaver schemes today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = { role: "user", text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend, language }),
      });

      if (!response.ok) {
        throw new Error("Chat service error");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "bot", text: data.text }]);
    } catch (error) {
      console.error(error);
      // Beautiful fallback answer customized to rural weavers in sandbox mode
      setTimeout(() => {
        let fallbackText = "";
        if (textToSend.toLowerCase().includes("break") || textToSend.includes("அறு") || textToSend.includes("நூல்")) {
          fallbackText = language === "ta"
            ? "நூல் அறுப்பை சரிசெய்ய:\n\n1. தறியை உடனே நிறுத்தி ஷட்டிலை விடுவிக்கவும்.\n\n2. உடைந்த இழை முனைகளைக் கண்டறிந்து, பிணைப்பு முடிச்சு (Weaver's Knot) மூலம் மெதுவாக இணைக்கவும்.\n\n3. அச்சுப்பலகை இழுவிசையை சற்று தளர்த்தவும்."
            : "To resolve warp thread breakage:\n\n1. Immediately pause the loom to prevent tangling.\n\n2. Find the broken ends and tie them gently using a Weaver's Knot.\n\n3. Re-thread through the reed eye and check the tension weight before restart.";
        } else if (textToSend.toLowerCase().includes("count") || textToSend.includes("80s") || textToSend.includes("நூல்")) {
          fallbackText = language === "ta"
            ? "நூல் எண்ணிக்கைகளின் விளக்கம்:\n\n• 80s நூல் என்பது மென்மையான நடுத்தர பருத்தி ஆடைகளுக்கு உகந்தது.\n\n• 100s நூல் மிகவும் மெல்லியது, உயர்ந்த பட்டுப்போன்ற பருத்தி வேஷ்டி மற்றும் சேலைகளுக்குப் பயன்படுகிறது. இதற்கு கூடுதல் தறி இழுவிசை தேவை."
            : "Cotton Yarn Count Explanations:\n\n• 80s count: Medium-fine cotton, standard for durable sarees/dhotis.\n\n• 100s count: Extremely fine, lightweight luxury weaves. Requires high skill and careful shuttle velocity.";
        } else {
          fallbackText = language === "ta"
            ? "தங்கள் கேள்விக்கு நன்றி. நெசவாளர் கூட்டுறவுச் சங்கம் அல்லது தறி அசெம்பிளர் மூலம் மேலும் குறிப்பிட்ட தொழில்நுட்ப வழிகாட்டுதலைப் பெறலாம். உதவி எண்: 1800-425-4025."
            : "Thanks for asking. For specialized custom patterns, consult your local cooperative society manager or call 1800-425-4025.";
        }

        setMessages((prev) => [...prev, { role: "bot", text: fallbackText }]);
      }, 1500);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend(input);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg h-[80vh] flex flex-col overflow-hidden border border-gray-200 shadow-2xl">
        
        {/* Header Dialog */}
        <div className="bg-[#1F3A5F] text-white p-5 flex justify-between items-center shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-teal-600 rounded-xl">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h4 className="font-extrabold text-lg">{t.assistantTitle}</h4>
              <p className="text-teal-100 text-[10px] font-bold uppercase tracking-wider">
                {language === "ta" ? "நேரடி செயற்கை நுண்ணறிவு" : "Online Weaver Brain"}
              </p>
            </div>
          </div>
          <button
            id="close-assistant-btn"
            onClick={onClose}
            className="p-2 bg-white/10 hover:bg-white/25 rounded-full transition-colors text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messaging Logs Area */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-5 bg-slate-50 space-y-4"
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex items-start space-x-2.5 ${msg.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
            >
              {/* Avatar Icon */}
              <div className={`p-2 rounded-xl shrink-0 ${
                msg.role === "user" ? "bg-teal-600 text-white" : "bg-slate-200 text-slate-700"
              }`}>
                {msg.role === "user" ? <User className="h-4.5 w-4.5" /> : <Sparkles className="h-4.5 w-4.5 text-teal-700" />}
              </div>

              {/* Message bubble */}
              <div className={`p-4 rounded-2xl max-w-[80%] shadow-sm ${
                msg.role === "user"
                  ? "bg-[#1F3A5F] text-white rounded-tr-none font-semibold text-base"
                  : "bg-white text-slate-800 rounded-tl-none border border-gray-100 leading-relaxed font-semibold text-base whitespace-pre-wrap"
              }`}>
                {msg.text}
              </div>
            </div>
          ))}

          {/* Typing status */}
          {isTyping && (
            <div className="flex items-start space-x-2.5">
              <div className="p-2 rounded-xl bg-slate-200 text-slate-700 shrink-0">
                <Sparkles className="h-4.5 w-4.5 text-teal-700" />
              </div>
              <div className="bg-white text-gray-400 p-4 rounded-2xl rounded-tl-none border border-gray-100 text-sm font-bold flex items-center space-x-2">
                <RefreshCw className="h-4 w-4 animate-spin text-teal-600" />
                <span>{t.botTyping}</span>
              </div>
            </div>
          )}
        </div>

        {/* Suggestion fast buttons */}
        <div className="p-4 bg-white border-t border-gray-100 shrink-0 space-y-2">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center">
            <HelpCircle className="h-3.5 w-3.5 mr-1 text-teal-600" />
            {t.quickQuestions}
          </p>
          <div className="flex flex-col space-y-1.5">
            <button
              id="quick-q1-btn"
              onClick={() => handleSend(t.q1)}
              disabled={isTyping}
              className="text-left bg-slate-50 hover:bg-teal-50 hover:text-teal-900 border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 flex justify-between items-center transition-colors"
            >
              <span>{t.q1}</span>
              <ChevronRight className="h-3.5 w-3.5 opacity-60 text-teal-600" />
            </button>
            <button
              id="quick-q2-btn"
              onClick={() => handleSend(t.q2)}
              disabled={isTyping}
              className="text-left bg-slate-50 hover:bg-teal-50 hover:text-teal-900 border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 flex justify-between items-center transition-colors"
            >
              <span>{t.q2}</span>
              <ChevronRight className="h-3.5 w-3.5 opacity-60 text-teal-600" />
            </button>
            <button
              id="quick-q3-btn"
              onClick={() => handleSend(t.q3)}
              disabled={isTyping}
              className="text-left bg-slate-50 hover:bg-teal-50 hover:text-teal-900 border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 flex justify-between items-center transition-colors"
            >
              <span>{t.q3}</span>
              <ChevronRight className="h-3.5 w-3.5 opacity-60 text-teal-600" />
            </button>
          </div>
        </div>

        {/* Text Input area */}
        <div className="p-4 bg-slate-50 border-t border-gray-200 flex items-center space-x-2 shrink-0">
          <input
            id="chat-input-field"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={t.assistantPlaceholder}
            className="flex-1 bg-white border border-gray-200 rounded-2xl px-4 py-3.5 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-teal-600 text-sm"
            disabled={isTyping}
          />
          <button
            id="chat-send-btn"
            onClick={() => handleSend(input)}
            disabled={isTyping || !input.trim()}
            className="p-3.5 bg-teal-600 text-white rounded-2xl hover:bg-teal-700 disabled:bg-gray-300 disabled:text-gray-500 shadow transition-colors"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
