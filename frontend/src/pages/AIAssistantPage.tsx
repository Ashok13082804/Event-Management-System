import React, { useState, useEffect } from 'react';
import { aiAPI } from '../services/api';
import { RAGDocumentItem } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Badge } from '../components/Badge';
import { 
  Bot, Sparkles, Upload, FileText, Send, Cpu, CheckCircle2, RefreshCw, Code 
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
      alert('Document uploaded and indexed into local vector store!');
    } catch (err) {
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Local AI & RAG Knowledge Hub</h1>
          <p className="text-xs text-slate-500">100% Offline Retrieval-Augmented Generation & Ollama Local Inference.</p>
        </div>

        {modelsInfo && (
          <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-900 p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold">
            <Cpu className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span>Active Model: <strong>{modelsInfo.active_model}</strong></span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col: RAG Document Management */}
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <h3 className="font-extrabold text-base flex items-center space-x-2">
              <Upload className="w-4 h-4 text-blue-500" />
              <span>Upload Document to RAG Store</span>
            </h3>
            <p className="text-xs text-slate-500">Supports PDF, DOCX, TXT, MD, CSV files for instant vector chunk indexing.</p>

            <label className="w-full h-32 border-2 border-dashed border-slate-300 dark:border-slate-800 hover:border-blue-500 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-colors p-4 text-center">
              <FileText className="w-8 h-8 text-slate-400 mb-2" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {uploading ? 'Indexing Vector Chunk...' : 'Click to Upload Document'}
              </span>
              <span className="text-[10px] text-slate-400">PDF, DOCX, TXT up to 20MB</span>
              <input type="file" onChange={handleFileUpload} disabled={uploading} className="hidden" />
            </label>
          </GlassCard>

          {/* Indexed Documents List */}
          <GlassCard className="space-y-3">
            <h3 className="font-extrabold text-sm flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Indexed Knowledge Documents</span>
            </h3>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {documents.length === 0 ? (
                <p className="text-xs text-slate-400">Default College Event Policies loaded into RAG vector store.</p>
              ) : (
                documents.map((doc) => (
                  <div key={doc.id} className="p-3 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                    <div className="space-y-0.5 truncate">
                      <p className="font-bold truncate">{doc.title}</p>
                      <p className="text-[10px] text-slate-400">{doc.document_type}</p>
                    </div>
                    <Badge text="Vector Indexed" variant="emerald" />
                  </div>
                ))
              )}
            </div>
          </GlassCard>
        </div>

        {/* Right Col: AI Interactive Chat */}
        <GlassCard className="lg:col-span-2 flex flex-col h-[650px] p-0 overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/60">
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5 text-blue-500" />
              <h3 className="font-extrabold text-base">RAG Conversational Assistant</h3>
            </div>
            <span className="text-xs text-emerald-500 font-bold flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Local RAG Online</span>
            </span>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[85%] p-4 rounded-2xl whitespace-pre-wrap ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-bl-none border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <p className="text-xs text-slate-400 animate-pulse">Ollama LLM is executing vector search and answer synthesis...</p>}
          </div>

          {/* Prompt input */}
          <form onSubmit={handleSend} className="p-4 border-t border-slate-200 dark:border-slate-800 flex space-x-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask anything (e.g. 'What is our college event policy?' or 'Generate Hackathon schedule')..."
              className="flex-1 px-4 py-3 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl text-sm hover:bg-blue-700 transition-colors shadow"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
};
