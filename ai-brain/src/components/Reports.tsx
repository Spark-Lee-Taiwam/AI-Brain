import React from 'react';
import { 
  FileText, 
  Settings, 
  Bell, 
  Calendar, 
  LayoutPanelLeft, 
  CalendarRange, 
  Copy, 
  FileDown, 
  Share2,
  Sparkles,
  CheckSquare,
  Square
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const sampleMarkdown = `
# 本週工作回顧

## 關鍵成果
- 完成核心 AI 演算法優化，效能提升 24%。
- 成功部署新版數據分析模組至生產環境。
- 主導跨部門設計系統同步會議，確立 Q4 方向。

## 已完成任務
- [x] [DEV-402] Refactor data pipeline architecture
- [x] [UI-118] Implement dark mode toggle logic
- [x] [DOC-055] Update API documentation for v2.0

## 待處理事項
- [ ] [SEC-099] Audit security token rotation
- [ ] [UX-221] User testing for new onboarding flow
`;

export default function ReportsPage() {
  return (
    <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
      {/* Top Header */}
      <header className="flex justify-between items-center w-full px-6 h-16 sticky top-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30">
        <h2 className="font-display font-bold text-lg tracking-tight text-primary uppercase">自動化報表中心</h2>
        <div className="flex items-center gap-6">
          <span className="font-mono text-[10px] text-on-surface-variant flex items-center gap-2 uppercase tracking-tight">
            <span className="w-1.5 h-1.5 bg-primary-fixed-dim shadow-[0_0_8px_rgba(56,222,187,0.8)] animate-pulse" />
            AI Sync Active
          </span>
          <button className="text-primary hover:text-primary-fixed-dim transition-colors">
            <Bell size={20} />
          </button>
          <img 
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop" 
            alt="Avatar" 
            className="w-8 h-8 border border-outline-variant/30 object-cover grayscale ml-2" 
          />
        </div>
      </header>

      <div className="p-6 md:p-8 flex-1 flex flex-col gap-8 max-w-7xl mx-auto w-full">
        
        {/* Report Generator Controls */}
        <section className="bg-surface-container-low/50 border border-outline-variant/20 p-6 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          <div className="flex flex-col gap-1">
            <h3 className="font-display font-semibold text-lg text-primary uppercase tracking-tight">報告生成器</h3>
            <p className="font-sans text-sm text-on-surface-variant">Select timeframe to synthesize AI insights.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto">
            {/* Date Range Simulation */}
            <div className="flex items-center border border-outline-variant bg-surface-container px-4 py-2 min-w-[240px] justify-center">
              <Calendar size={16} className="text-on-surface-variant mr-3" />
              <span className="font-mono text-xs text-on-surface uppercase pr-2">2023-10-23 - 2023-10-29</span>
            </div>
            
            <div className="flex gap-3 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none px-6 py-2 border border-primary-fixed-dim text-primary-fixed-dim font-mono text-[10px] uppercase tracking-wider hover:bg-primary-fixed-dim/10 hover:shadow-[0_0_15px_rgba(56,222,187,0.15)] transition-all flex items-center justify-center gap-2">
                <LayoutPanelLeft size={14} />
                生成週報
              </button>
              <button className="flex-1 sm:flex-none px-6 py-2 border border-outline text-on-surface font-mono text-[10px] uppercase tracking-wider hover:bg-surface-container-highest transition-all flex items-center justify-center gap-2">
                <CalendarRange size={14} />
                生成月報
              </button>
            </div>
          </div>
        </section>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
          
          {/* Markdown Preview Panel */}
          <section className="lg:col-span-8 bg-surface-container-low border border-outline-variant/30 flex flex-col overflow-hidden shadow-2xl">
            {/* Editor Header */}
            <div className="bg-surface-container-high border-b border-outline-variant/30 px-6 py-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-primary-fixed-dim" />
                <span className="font-mono text-[10px] text-on-surface uppercase tracking-widest">Markdown Preview</span>
              </div>
              <div className="flex gap-4">
                <button className="text-on-surface-variant hover:text-primary transition-colors">
                  <Copy size={16} />
                </button>
                <button className="text-on-surface-variant hover:text-primary transition-colors">
                  <FileDown size={16} />
                </button>
              </div>
            </div>
            
            {/* Markdown Content */}
            <article className="p-8 flex-1 overflow-y-auto bg-surface-dim font-sans text-sm text-on-surface leading-relaxed">
              <div className="prose prose-invert max-w-none 
                prose-h1:font-display prose-h1:text-4xl prose-h1:font-bold prose-h1:text-primary prose-h1:border-b prose-h1:border-outline-variant/30 prose-h1:pb-4 prose-h1:mb-8
                prose-h2:font-display prose-h2:text-lg prose-h2:text-primary-fixed-dim prose-h2:mb-4 prose-h2:uppercase prose-h2:tracking-tight
                prose-ul:list-none prose-ul:p-0 prose-ul:ml-2
                prose-li:flex prose-li:items-start prose-li:gap-2 prose-li:mb-2 prose-li:text-on-surface-variant
              ">
                <ReactMarkdown
                  components={{
                    li: ({ children, ...props }) => {
                      const text = String(children);
                      if (text.includes('[x]')) {
                        return <li className="flex items-center gap-3"><CheckSquare size={14} className="text-primary-fixed-dim flex-shrink-0" /> {text.replace('[x]', '')}</li>;
                      }
                      if (text.includes('[ ]')) {
                        return <li className="flex items-center gap-3"><Square size={14} className="text-outline flex-shrink-0" /> {text.replace('[ ]', '')}</li>;
                      }
                      return <li className="flex items-start gap-3"><span className="w-1 h-1 bg-outline rounded-full mt-2 flex-shrink-0" /> {children}</li>;
                    }
                  }}
                >
                  {sampleMarkdown}
                </ReactMarkdown>
              </div>
            </article>
          </section>

          {/* AI Insights Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-surface-container-low border border-primary-fixed-dim/30 p-6 shadow-[0_0_20px_rgba(56,222,187,0.03)] border-l-2">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles size={20} className="text-primary-fixed-dim" />
                <h3 className="font-display font-semibold text-lg text-primary uppercase tracking-tight">關鍵成果 (Highlight)</h3>
              </div>
              
              <p className="font-sans text-xs text-on-surface-variant mb-6 leading-relaxed">
                AI identified top 3 achievements based on semantic weight of completed tasks.
              </p>
              
              <div className="space-y-3">
                {[
                  { id: '01', text: '演算法效能提升 24% (Impact: High)' },
                  { id: '02', text: '模組生產環境部署完成' },
                  { id: '03', text: '跨部門設計系統 Q4 規劃確立' }
                ].map((item) => (
                  <div key={item.id} className="p-4 bg-surface-container border border-outline-variant/50 flex gap-4 hover:border-primary-fixed-dim/40 transition-colors">
                    <div className="font-mono text-sm text-primary-fixed-dim">{item.id}</div>
                    <div className="font-sans text-xs text-on-surface">{item.text}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Export Actions */}
            <div className="bg-surface-container-low border border-outline-variant/20 p-6 flex flex-col gap-3">
              <h4 className="font-mono text-[9px] text-on-surface-variant uppercase tracking-[0.3em] mb-3">Export Options</h4>
              <button className="w-full flex justify-between items-center p-4 border border-outline hover:bg-white/[0.03] transition-all text-on-surface font-mono text-[10px] uppercase tracking-wider">
                <span>複製 Markdown</span>
                <Copy size={16} />
              </button>
              <button className="w-full flex justify-between items-center p-4 border border-outline hover:bg-white/[0.03] transition-all text-on-surface font-mono text-[10px] uppercase tracking-wider">
                <span>匯出 PDF</span>
                <FileDown size={16} />
              </button>
              <button className="w-full flex justify-between items-center p-4 border border-outline hover:bg-white/[0.03] transition-all text-on-surface font-mono text-[10px] uppercase tracking-wider">
                <span>Share via Link</span>
                <Share2 size={16} />
              </button>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
