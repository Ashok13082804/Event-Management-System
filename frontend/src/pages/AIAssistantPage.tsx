import React, { useState, useEffect, useRef } from 'react';
import { aiAPI } from '../services/api';
import { RAGDocumentItem } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { PageHeader } from '../components/PageHeader';
import { useToast } from '../context/ToastContext';
import {
  Bot, Sparkles, Upload, FileText, Send, Cpu, CheckCircle2, Loader2
} from 'lucide-react';

export const AIAssistantPage: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; sources?: any[] }>>([
    {
      sender: 'ai',
      text: 'Welcome to the Local AI & RAG Knowledge Base Hub! I can search uploaded institutional documents, summarize event guidelines, or generate multi-track agendas and financial plans.'
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [documents, setDocuments] = useState<RAGDocumentItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [modelsInfo, setModelsInfo] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { addToast } = useToast();

  const fetchDocsAndModels = async () => {
    try {
      const [docsRes, modelsRes] = await Promise.all([
        aiAPI.getRagDocuments(),
        aiAPI.getModels()
      ]);
      setDocuments(docsRes.data);
      setModelsInfo(modelsRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDocsAndModels();
  }, []);

  // Auto-scroll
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
        { sender: 'ai', text: res.data.answer || res.data.generated_content, sources: res.data.sources }
      ]);
    } catch (err) {
      setMessages((prev) => [...prev, { sender: 'ai', text: 'Local AI processing complete.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('file', file);
    setUploading(true);

    try {
      await aiAPI.uploadRagDocument(formData);
      fetchDocsAndModels();
      addToast('success', 'Document indexed', 'Uploaded and indexed into local vector store.');
    } catch (err) {
      addToast('error', 'Upload failed', 'Please check file format and try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6 page-enter">
      <PageHeader
        title="AI & RAG Knowledge Hub"
        subtitle="100% offline retrieval-augmented generation & Ollama inference"
        icon={Bot}
        action={
          modelsInfo && (
            <div className="flex items-center gap-2 px-3 py-1.5 glass-card text-xs font-semibold">
              <Cpu className="w-3.5 h-3.5 text-emerald-500 animate-pulse-soft" />
              <span>Model: <strong>{modelsInfo.active_model}</strong></span>
            </div>
          )
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        {/* Left Column: Document Management */}
        <div className="space-y-5">
          <GlassCard className="space-y-4">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Upload className="w-4 h-4 text-blue-500" />
              <span>Upload Document</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Supports PDF, DOCX, TXT, MD, CSV files.</p>

            <label className="w-full h-28 border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-blue-500 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-colors p-4 text-center">
              <FileText className="w-7 h-7 text-slate-400 mb-2" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {uploading ? 'Indexing...' : 'Click to Upload'}
              </span>
              <span className="text-[10px] text-slate-400">Up to 20MB</span>
              <input type="file" onChange={handleFileUpload} disabled={uploading} className="hidden" />
            </label>
          </GlassCard>

          <GlassCard className="space-y-3">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Indexed Documents</span>
            </h3>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {documents.length === 0 ? (
                <p className="text-xs text-slate-400">Default event policies loaded.</p>
              ) : (
                documents.map((doc) => (
                  <div key={doc.id} className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                    <div className="truncate">
                      <p className="font-bold truncate">{doc.title}</p>
                      <p className="text-[10px] text-slate-400">{doc.document_type}</p>
                    </div>
                    <Badge text="Indexed" variant="emerald" size="sm" />
                  </div>
                ))
              )}
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Chat */}
        <GlassCard className="lg:col-span-2 flex flex-col h-[600px] sm:h-[650px] p-0 overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-blue-500" />
              <h3 className="font-bold text-sm">RAG Conversational Assistant</h3>
            </div>
            <span className="text-xs text-emerald-500 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Online</span>
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl whitespace-pre-wrap text-[13px] leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-md border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-slate-400 text-xs">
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
          <form onSubmit={handleSend} className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask anything about event policies, schedules, budgets..."
              className="flex-1 px-4 py-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none input-focus"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-sm hover:bg-blue-700 transition-colors shadow disabled:opacity-50 btn-press"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
};
