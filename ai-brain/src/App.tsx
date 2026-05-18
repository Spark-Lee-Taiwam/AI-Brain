import React, { useState } from 'react';
import Sidebar from './components/Sidebar.tsx';
import DashboardPage from './components/Dashboard.tsx';
import AssistantPage from './components/Assistant.tsx';
import ReportsPage from './components/Reports.tsx';
import SettingsPage from './components/Settings.tsx';
import { 
  Compass, 
  ClipboardList, 
  ShieldCheck, 
  CalendarClock, 
  BarChart3 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('assistant');

  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage />;
      case 'assistant':
        return <AssistantPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <AssistantPage />;
    }
  };

  return (
    <div className="flex h-screen w-screen bg-background text-on-surface font-sans selection:bg-primary-fixed-dim/30 selection:text-primary-fixed overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 flex h-full relative">
        <div className="flex-1 h-full relative border-r border-outline-variant/20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="h-full w-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Sidebar - Specifically for Assistant Flow as seen in screenshot */}
        {activeTab === 'assistant' && (
          <aside className="w-80 bg-surface-container-low hidden lg:flex flex-col border-l border-outline-variant/20 h-full p-8 z-10 shrink-0">
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-outline-variant/30">
              <span className="material-symbols-outlined text-primary-fixed-dim">explore</span>
              <h3 className="font-display font-semibold text-base text-primary uppercase tracking-tight">常用查詢建議</h3>
            </div>
            
            <div className="flex flex-col gap-4 overflow-y-auto">
              {[
                { title: '總結本週專案進度', desc: '掃描所有專案群組與郵件', icon: 'summarize' },
                { title: '查詢 A 專案的決策背景', desc: '回溯歷史文件與會議紀錄', icon: 'policy' },
                { title: '列出今日高優先級郵件', desc: '過濾來自重要客戶的未讀訊息', icon: 'schedule' },
                { title: '生成近期行銷數據圖表', desc: '統整 GA4 與內部 CRM 數據', icon: 'insights' }
              ].map((query, i) => (
                <button 
                  key={i} 
                  className="text-left p-4 bg-surface-container border border-outline-variant/40 hover:border-primary-fixed-dim/60 hover:bg-surface-container-high transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary-fixed-dim text-sm mt-1 transition-colors">{query.icon}</span>
                    <div>
                      <p className="font-sans text-sm text-on-surface group-hover:text-primary transition-colors font-medium">{query.title}</p>
                      <p className="font-mono text-[10px] text-on-surface-variant/60 mt-1 line-clamp-1">{query.desc}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Context Info Box */}
            <div className="mt-auto pt-8 border-t border-outline-variant/30">
              <div className="bg-surface-container-lowest p-4 border border-outline-variant/20 hover:border-primary-fixed-dim/30 transition-all">
                <p className="font-mono text-[10px] text-on-surface-variant mb-4 flex items-center justify-between uppercase tracking-wider">
                  <span>目前索引資料量</span>
                  <span className="text-primary-fixed-dim">1.2 TB</span>
                </p>
                <div className="w-full h-1 bg-surface-container-high relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary-fixed-dim w-3/4 shadow-[0_0_10px_rgba(56,222,187,0.4)]" />
                </div>
              </div>
            </div>
          </aside>
        )}
      </main>
    </div>
  );
}
