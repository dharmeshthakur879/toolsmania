import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Bot, User, Trash2, RefreshCw, Sparkles, Copy, Check, 
  AlertCircle, Sliders, Shield, MessageSquare, Terminal
} from 'lucide-react';
import { ToolDefinition } from '../../../types/tools';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

const PRESET_PERSONAS = [
  { label: 'Strategic Consultant', role: 'Executive strategic consultant focusing on high-ROI business frameworks and actionable growth plans.' },
  { label: 'Senior Software Architect', role: 'Principal software engineer specializing in clean architecture, TypeScript, distributed systems, and modern APIs.' },
  { label: 'Creative Copywriter', role: 'World-class direct-response copywriter skilled in persuasive psychology, storytelling, and high conversion.' },
  { label: 'Academic Researcher', role: 'PhD-level research fellow experienced in methodology design, literature synthesis, and empirical critique.' },
  { label: 'General AI Assistant', role: 'Helpful, concise, accurate, and structured AI assistant.' }
];

export const AiChatView: React.FC<{ tool: ToolDefinition }> = ({ tool }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-msg',
      role: 'model',
      text: 'Hello! I am your AI Assistant powered by Gemini 3.7 Flash. How can I help you brainstorm, code, analyze, or draft today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPersona, setSelectedPersona] = useState(PRESET_PERSONAS[0]);
  const [temperature, setTemperature] = useState(0.7);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanText = inputVal.trim();
    if (!cleanText || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: cleanText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputVal('');
    setIsLoading(true);
    setErrorMsg(null);

    try {
      // Send conversation history to /api/ai/chat
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newHistory.map(m => ({
            role: m.role === 'model' ? 'model' : 'user',
            text: m.text
          })),
          systemInstruction: `You are a ${selectedPersona.label}. ${selectedPersona.role} Provide clear, structured, formatted Markdown responses. Never return conversational fluff or disclaimers.`,
          temperature
        })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server responded with status ${res.status}`);
      }

      const data = await res.json();
      if (data.reply) {
        const modelMsg: Message = {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages([...newHistory, modelMsg]);
      } else {
        throw new Error('Received empty response from AI model.');
      }
    } catch (err: any) {
      console.error('Chat error:', err);
      setErrorMsg(err.message || 'Failed to communicate with AI chat service.');
      const fallbackMsg: Message = {
        id: `model-err-${Date.now()}`,
        role: 'model',
        text: `⚠️ **Service Notification:** ${err.message || 'Could not reach server AI endpoint.'}\n\nPlease check server connectivity or API key configuration.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...newHistory, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'model',
        text: 'Chat history cleared. How can I assist you now?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div id="ai-chat-assistant-container" className="w-full bg-white rounded-2xl border border-gray-200 shadow-xs flex flex-col h-[650px] overflow-hidden">
      {/* Header with Persona & Settings */}
      <div className="p-4 bg-gray-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-900 flex items-center">
              Gemini 3.7 Flash Assistant
              <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                Multi-Turn Session
              </span>
            </h3>
            <span className="text-[11px] text-gray-500">{selectedPersona.label}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Persona selector */}
          <select
            value={selectedPersona.label}
            onChange={(e) => {
              const p = PRESET_PERSONAS.find(x => x.label === e.target.value);
              if (p) setSelectedPersona(p);
            }}
            className="text-xs px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-700 font-medium focus:ring-2 focus:ring-blue-500"
          >
            {PRESET_PERSONAS.map(p => (
              <option key={p.label} value={p.label}>{p.label}</option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleClearChat}
            className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Clear Chat History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
        {messages.map((m) => {
          const isModel = m.role === 'model';
          return (
            <div
              key={m.id}
              className={`flex items-start space-x-3 ${isModel ? '' : 'flex-row-reverse space-x-reverse'}`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${
                  isModel ? 'bg-blue-600 text-white' : 'bg-gray-800 text-white'
                }`}
              >
                {isModel ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
              </div>

              <div
                className={`max-w-[82%] rounded-2xl p-4 text-xs leading-relaxed shadow-xs relative group ${
                  isModel 
                    ? 'bg-white text-gray-900 border border-gray-200' 
                    : 'bg-blue-600 text-white'
                }`}
              >
                <div className="whitespace-pre-wrap font-sans">
                  {m.text}
                </div>

                <div className={`mt-2 flex items-center justify-between text-[10px] ${isModel ? 'text-gray-400' : 'text-blue-200'}`}>
                  <span>{m.timestamp}</span>
                  {isModel && (
                    <button
                      type="button"
                      onClick={() => handleCopy(m.text, m.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:text-blue-600 flex items-center"
                      title="Copy response"
                    >
                      {copiedId === m.id ? <Check className="w-3 h-3 text-emerald-600 mr-1" /> : <Copy className="w-3 h-3 mr-1" />}
                      <span>{copiedId === m.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-start space-x-3">
            <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <div className="bg-white border border-gray-200 p-3.5 rounded-2xl text-xs text-gray-600 flex items-center space-x-2 shadow-xs">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-600" />
              <span>Gemini is thinking and drafting response...</span>
            </div>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Error alert if any */}
      {errorMsg && (
        <div className="px-4 py-2 bg-red-50 border-t border-red-100 text-red-700 text-xs flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-red-500 hover:text-red-800 font-bold">Dismiss</button>
        </div>
      )}

      {/* Chat Input Bar */}
      <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-200 flex items-center space-x-2">
        <textarea
          rows={1}
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Ask a question, request code, or discuss a topic... (Press Enter to send)"
          className="flex-1 px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white resize-none max-h-28"
        />
        <button
          type="submit"
          disabled={!inputVal.trim() || isLoading}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl font-bold text-xs shadow-xs transition-colors flex items-center space-x-1.5 shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Send</span>
        </button>
      </form>
    </div>
  );
};
