import React, { useState } from 'react';
import { 
  MessageSquare, 
  History, 
  Filter, 
  Bot, 
  Send, 
  Paperclip, 
  Image as ImageIcon,
  ChevronDown,
  Database,
  AlarmClock,
  FileEdit,
  ExternalLink
} from 'lucide-react';
import { motion } from 'motion/react';
import { api } from '../api.ts';

interface Message {
  role: 'user' | 'ai';
  content: string;
  sources?: string[];
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await api.chat(input);
      const aiMsg: Message = { 
        role: 'ai', 
        content: response.answer,
        sources: response.sources
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("Failed to chat:", error);
      const errorMsg: Message = { role: 'ai', content: "抱歉，目前無法連線至 AI 服務。" };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex-1 flex flex-col relative h-full">
      {/* Top Header */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-outline-variant/30 bg-surface/80 backdrop-blur-xl sticky top-0 z-10 w-full">
        <div className="flex items-center gap-2">
          <MessageSquare className="text-primary-fixed-dim w-5 h-5" />
          <h2 className="font-display font-semibold text-lg tracking-tight text-primary">專案諮詢與資料檢索</h2>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-on-surface-variant hover:bg-white/5 hover:text-primary-fixed-dim transition-all">
            <History size={20} />
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary transition-colors text-xs font-mono">
            <Filter size={14} />
            篩選來源
          </button>
        </div>
      </header>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8 pb-40">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full opacity-30 grayscale">
            <Bot size={48} className="mb-4" />
            <p className="font-mono text-xs">Waiting for neural link established...</p>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} w-full gap-4`}>
            {msg.role === 'ai' && (
              <div className="w-8 h-8 bg-surface-container border border-outline-variant flex-shrink-0 flex items-center justify-center relative mt-1">
                <Bot size={16} className="text-primary-fixed-dim" />
                <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-primary-fixed-dim shadow-[0_0_8px_rgba(56,222,187,0.5)] animate-pulse" />
              </div>
            )}
            
            <div className={`${msg.role === 'user' ? 'max-w-[70%] bg-surface-container-high' : 'max-w-[80%]'} border border-outline-variant/30 p-4 shadow-sm`}>
              <p className="font-sans text-sm text-on-surface leading-relaxed whitespace-pre-wrap">
                {msg.content}
              </p>
              
              {msg.sources && msg.sources.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {msg.sources.map((s, idx) => (
                    <button key={idx} className="flex items-center gap-1.5 px-2 py-1 bg-surface-container border border-outline-variant/50 text-primary-fixed-dim font-mono text-[10px] hover:border-primary-fixed-dim hover:bg-primary-fixed-dim/5 transition-all">
                      <FileText size={12} />
                      [{idx + 1}] {s.split('\\').pop() || s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start w-full gap-4">
            <div className="w-8 h-8 bg-surface-container border border-outline-variant flex-shrink-0 flex items-center justify-center relative mt-1">
              <Bot size={16} className="text-primary-fixed-dim" />
              <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-primary-fixed-dim shadow-[0_0_8px_rgba(56,222,187,0.5)] animate-pulse" />
            </div>
            <div className="p-4 border border-outline-variant/30 animate-pulse">
              <div className="w-40 h-2 bg-outline-variant/30 mb-2" />
              <div className="w-24 h-2 bg-outline-variant/20" />
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-background via-background/90 to-transparent">
        <div className="relative bg-surface-container border border-outline-variant/50 p-1 flex flex-col shadow-2xl shadow-black/40 backdrop-blur-xl">
          <textarea 
            className="w-full bg-transparent border-none text-on-surface font-sans text-sm placeholder-on-surface-variant/40 focus:ring-0 resize-none p-3 min-h-[50px] max-h-[200px]"
            placeholder="輸入指令或查詢資料，例如：「分析上週的使用者回饋報告」..."
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <div className="flex justify-between items-center px-3 pb-3">
            <div className="flex gap-2 items-center">
              <button className="p-1.5 text-on-surface-variant hover:text-primary-fixed-dim transition-colors">
                <Paperclip size={18} />
              </button>
              <button className="p-1.5 text-on-surface-variant hover:text-primary-fixed-dim transition-colors">
                <ImageIcon size={18} />
              </button>
              <div className="w-[1px] h-4 bg-outline-variant/30 mx-1" />
              <button className="flex items-center gap-1.5 px-2 py-1 bg-surface-container-high border border-outline-variant/30 text-on-surface-variant font-mono text-[10px] hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all">
                <Database size={12} />
                本機知識庫
                <ChevronDown size={12} />
              </button>
            </div>
            <button 
              onClick={handleSend}
              disabled={loading}
              className="w-9 h-9 flex items-center justify-center bg-primary-fixed-dim text-on-primary-fixed-variant hover:shadow-[0_0_20px_rgba(56,222,187,0.3)] transition-all disabled:opacity-50"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
