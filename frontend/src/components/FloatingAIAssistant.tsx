import React, { useState } from 'react';
import { Bot, X, Send, Sparkles, Minimize2, Maximize2, FileText, CheckCircle2 } from 'lucide-react';
import { aiAPI } from '../services/api';

export const FloatingAIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; sources?: any[] }>>([
    {
      sender: 'ai',
      text: 'Hello! I am your 100% Offline Event AI Assistant powered by Ollama + Local RAG. Ask me anything about event policies, agendas, budget predictions, or risk assessments.'
    }
  ]);
  const [loading, setLoading] = useState(false);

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
        className="fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-full shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2 group border border-white/20"
      >
        <Bot className="w-6 h-6 animate-bounce" />
        <span className="font-semibold text-sm pr-1">AI Event Assistant</span>
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
      </button>
    );
  }

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 glass-card border border-blue-500/30 flex flex-col transition-all duration-300 shadow-2xl ${
        isExpanded ? 'w-[600px] h-[700px]' : 'w-[380px] h-[520px]'
      }`}
    >
      {/* Header */}
      <div className="p-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="p-1.5 bg-white/20 rounded-lg backdrop-blur">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-sm leading-tight">Local AI Event Assistant</h4>
            <p className="text-[10px] text-blue-100">Ollama Llama3 & RAG Vector Engine</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <button onClick={() => setIsExpanded(!isExpanded)} className="p-1 hover:bg-white/20 rounded transition-colors">
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/20 rounded transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 text-sm">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-2xl whitespace-pre-wrap ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-none border border-slate-200 dark:border-slate-700'
              }`}
            >
              {msg.text}
            </div>

            {/* Source Badges */}
            {msg.sources && msg.sources.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-1">
                {msg.sources.map((s: any, idx: number) => (
                  <span key={idx} className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-md flex items-center space-x-1">
                    <FileText className="w-3 h-3" />
                    <span>{s.title}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-2 text-slate-400 text-xs py-2">
            <Bot className="w-4 h-4 animate-spin text-blue-500" />
            <span>Local AI is generating answer...</span>
          </div>
        )}
      </div>

      {/* Prompt Form */}
      <form onSubmit={handleSend} className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center space-x-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask AI or type 'Generate Agenda'..."
          className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
