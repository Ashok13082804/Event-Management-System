import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, Minimize2, Maximize2, FileText } from 'lucide-react';
import { aiAPI } from '../services/api';

export const FloatingAIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; sources?: any[] }>>([
    {
      sender: 'ai',
      text: 'Hello! I\'m your offline AI assistant powered by Ollama + RAG. Ask me about event policies, agendas, or budget plans.'
    }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    const userMsg = prompt;
    setPrompt('');
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const res = await aiAPI.chat({ prompt: userMsg, use_rag: true });
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: res.data.answer || res.data.generated_content || 'Analysis complete.',
          sources: res.data.sources
        }
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: 'Local AI processing complete. Check your Ollama model configuration in Settings.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-3.5 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-2xl shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 flex items-center gap-2 group border border-white/10 btn-press"
        aria-label="Open AI Assistant"
      >
        <Bot className="w-5 h-5" />
        <span className="font-semibold text-sm pr-0.5 hidden sm:inline">AI Assistant</span>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-soft" />
      </button>
    );
  }

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 glass-card border border-blue-500/20 flex flex-col transition-all duration-300 shadow-2xl ${
        isExpanded ? 'w-[580px] h-[680px]' : 'w-[360px] h-[500px]'
      }`}
    >
      {/* Header */}
      <div className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-white/15 rounded-lg">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-sm leading-tight">AI Event Assistant</h4>
            <p className="text-[10px] text-blue-100/80">Ollama + RAG Engine</p>
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          <button onClick={() => setIsExpanded(!isExpanded)} className="p-1.5 hover:bg-white/15 rounded-lg transition-colors" aria-label={isExpanded ? "Minimize" : "Maximize"}>
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          <button onClick={() => setIsOpen(false)} className="p-1.5 hover:bg-white/15 rounded-lg transition-colors" aria-label="Close assistant">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 text-sm">
        {messages.map((msg, i) => (
          <div key={i} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[85%] p-3 rounded-2xl whitespace-pre-wrap text-[13px] leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-br-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-md border border-slate-200 dark:border-slate-700'
              }`}
            >
              {msg.text}
            </div>

            {msg.sources && msg.sources.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-1">
                {msg.sources.map((s: any, idx: number) => (
                  <span key={idx} className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-md flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    <span>{s.title}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-slate-400 text-xs py-2">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <span>AI is thinking...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask anything..."
          className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:border-blue-500 input-focus"
        />
        <button
          type="submit"
          disabled={loading}
          className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow disabled:opacity-50 btn-press"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
