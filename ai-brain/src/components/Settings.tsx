import React, { useState, useEffect } from 'react';
import { 
  RefreshCcw, 
  ShieldCheck, 
  X, 
  PlusCircle, 
  FolderOpen, 
  Mail,
  Zap,
  EyeOff,
  Database,
  Ban,
  Save
} from 'lucide-react';
import { api } from '../api.ts';

export default function SettingsPage() {
  const [syncFreq, setSyncFreq] = useState(2);
  const [keywords, setKeywords] = useState(['急件', '客戶投訴', 'Q3 Report']);
  const [monitorPath, setMonitorPath] = useState('');
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await api.getSettings();
        setMonitorPath(data.monitor_path);
        setIsMonitoring(data.is_monitoring);
      } catch (error) {
        console.error("Failed to fetch settings:", error);
      }
    };
    fetchSettings();
  }, []);

  const handleSaveSettings = async () => {
    try {
      const data = await api.updateSettings(monitorPath);
      setMonitorPath(data.monitor_path);
      setMessage('設定已成功更新！');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error("Failed to update settings:", error);
      setMessage('更新失敗，請檢查路徑。');
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
      {/* Background Decorative Mesh - Simulation of the tech background */}
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-30">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full bg-[radial-gradient(circle,rgba(56,222,187,0.1)_0%,transparent_70%)]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] rounded-full bg-[radial-gradient(circle,rgba(56,222,187,0.05)_0%,transparent_70%)]" />
      </div>

      <div className="p-6 md:p-12 max-w-6xl mx-auto w-full">
        <div className="mb-12">
          <h1 className="font-display font-bold text-5xl text-primary tracking-tighter mb-4 uppercase">系統設置</h1>
          <p className="font-sans text-base text-on-surface-variant flex items-center gap-2">
            <Zap size={16} className="text-primary-fixed-dim" />
            Configure neural pathways and data integration parameters.
          </p>
          {message && (
            <div className="mt-4 p-3 bg-primary-fixed-dim/10 border border-primary-fixed-dim text-primary-fixed-dim font-mono text-xs animate-pulse">
              {message}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sync Settings */}
          <section className="lg:col-span-8 bg-surface-container-low border border-outline-variant/30 p-8 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary-fixed-dim/40 group-hover:bg-primary-fixed-dim transition-colors" />
            
            <div className="flex items-center gap-3 mb-10">
              <Database size={24} className="text-primary-fixed-dim" />
              <h2 className="font-display font-semibold text-2xl text-primary uppercase tracking-tight">數據同步設置</h2>
            </div>

            <div className="space-y-12">
              <div>
                <label className="block font-mono text-[10px] text-on-surface-variant mb-4 uppercase tracking-[0.2em]">Monitor Path (監控目錄路徑)</label>
                <div className="flex gap-4">
                  <div className="flex-1 flex items-center border-b border-outline-variant/50 focus-within:border-primary-fixed-dim transition-colors pb-2">
                    <FolderOpen size={18} className="text-on-surface-variant mr-3" />
                    <input 
                      type="text" 
                      value={monitorPath}
                      onChange={(e) => setMonitorPath(e.target.value)}
                      placeholder="例如: C:\Users\YourName\Documents\AI_Brain_Monitor"
                      className="w-full bg-transparent border-none focus:ring-0 p-0 font-mono text-sm text-on-surface"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] text-on-surface-variant mb-6 uppercase tracking-[0.2em]">Sync Frequency (同步頻率)</label>
                <div className="flex items-center justify-between gap-10">
                  <span className="font-mono text-xs text-on-surface uppercase min-w-[100px]">每小時 (Hourly)</span>
                  <input 
                    type="range" 
                    min="1" 
                    max="3" 
                    value={syncFreq}
                    onChange={(e) => setSyncFreq(parseInt(e.target.value))}
                    className="flex-1 accent-primary-fixed-dim bg-surface-container-highest rounded-none h-[2px] appearance-none cursor-pointer"
                  />
                  <span className="font-mono text-xs text-on-surface uppercase min-w-[100px] text-right">每日 (Daily)</span>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] text-on-surface-variant mb-6 uppercase tracking-[0.2em]">Connection Status (連接狀態)</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'Microsoft Teams', status: 'Connected', icon: Mail, active: true },
                    { name: 'Local Folders', status: isMonitoring ? 'Syncing' : 'Paused', icon: FolderOpen, active: isMonitoring }
                  ].map((item) => (
                    <div key={item.name} className="flex items-center justify-between p-4 border border-outline-variant/20 bg-surface/40 hover:border-primary-fixed-dim/30 transitiion-all">
                      <div className="flex items-center gap-4">
                        <item.icon size={18} className="text-on-surface-variant" />
                        <span className="font-sans text-sm text-on-surface">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${item.active ? 'bg-primary-fixed-dim shadow-[0_0_8px_rgba(56,222,187,0.6)] animate-pulse' : 'bg-outline-variant'}`} />
                        <span className={`font-mono text-[10px] uppercase tracking-wider ${item.active ? 'text-primary-fixed-dim' : 'text-on-surface-variant'}`}>{item.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Keyword Subscriptions */}
          <section className="lg:col-span-4 bg-surface-container-low border border-outline-variant/30 p-8 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary-fixed-dim">radar</span>
              <h2 className="font-display font-semibold text-2xl text-primary uppercase tracking-tight">關鍵字訂閱</h2>
            </div>
            
            <p className="font-sans text-xs text-on-surface-variant mb-8 leading-relaxed">
              High-priority signal targets that trigger instant AI surfacing.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {keywords.map((kw) => (
                <div key={kw} className="px-3 py-1.5 border border-primary-fixed-dim/50 flex items-center bg-primary-fixed-dim/5 group hover:border-primary-fixed-dim transition-colors">
                  <span className="font-mono text-[10px] text-primary-fixed-dim mr-3">{kw}</span>
                  <button 
                    onClick={() => setKeywords(keywords.filter(k => k !== kw))}
                    className="text-primary-fixed-dim/50 hover:text-primary transition-colors"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-auto relative">
              <input 
                type="text"
                placeholder="Add keyword..."
                className="w-full bg-transparent border-0 border-b border-outline-variant/50 focus:border-primary-fixed-dim focus:ring-0 px-0 py-3 font-mono text-[10px] text-on-surface placeholder-on-surface-variant/40"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.currentTarget.value) {
                    setKeywords([...keywords, e.currentTarget.value]);
                    e.currentTarget.value = '';
                  }
                }}
              />
              <PlusCircle className="absolute right-0 top-1/2 -translate-y-1/2 text-primary-fixed-dim w-5 h-5 cursor-pointer" />
            </div>
          </section>

          {/* Privacy & Filtering */}
          <section className="lg:col-span-12 bg-surface-container-low border border-outline-variant/30 p-8 mt-4">
            <div className="flex items-center gap-3 mb-10">
              <ShieldCheck size={24} className="text-primary-fixed-dim" />
              <h2 className="font-display font-semibold text-2xl text-primary uppercase tracking-tight">隱私與過濾</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
              <div className="flex items-center justify-between border-b border-outline-variant/20 pb-6">
                <div className="flex flex-col gap-1">
                  <div className="font-sans text-base text-on-surface tracking-tight">Process Personal Emails</div>
                  <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">Include personal inboxes in neural analysis</div>
                </div>
                <div className="w-12 h-6 bg-surface-container-highest relative flex items-center px-1 cursor-pointer transition-colors hover:bg-primary-fixed-dim/10 group">
                  <div className="w-4 h-4 bg-outline transition-transform duration-300 group-hover:bg-primary-fixed-dim" />
                </div>
              </div>

              <div className="flex items-center justify-between border-b border-outline-variant/20 pb-6">
                <div className="flex flex-col gap-1">
                  <div className="font-sans text-base text-on-surface tracking-tight">Financial Data Filter</div>
                  <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider">Automatically redact financial numbers</div>
                </div>
                <div className="w-12 h-6 bg-primary-fixed-dim/20 relative flex items-center px-1 justify-end cursor-pointer">
                  <div className="w-4 h-4 bg-primary-fixed-dim shadow-[0_0_10px_rgba(56,222,187,0.5)]" />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block font-mono text-[10px] text-on-surface-variant mb-4 uppercase tracking-[0.2em]">Exclude Keywords (排除關鍵字)</label>
                <div className="flex items-center border-b border-outline-variant/50 focus-within:border-primary-fixed-dim transition-colors pb-2">
                  <Ban size={16} className="text-on-surface-variant mr-3" />
                  <input 
                    type="text"
                    defaultValue="Personal, Drafts, Archive"
                    className="w-full bg-transparent border-none focus:ring-0 p-0 font-mono text-xs text-on-surface tracking-wider"
                  />
                </div>
              </div>
            </div>
          </section>

          <div className="lg:col-span-12 flex justify-end mt-8">
            <button 
              onClick={handleSaveSettings}
              className="px-10 py-3 border border-primary-fixed-dim text-primary-fixed-dim font-mono text-[10px] uppercase tracking-[0.2em] hover:bg-primary-fixed-dim/10 hover:shadow-[0_0_20px_rgba(56,222,187,0.2)] transition-all flex items-center gap-3"
            >
              <Save size={16} />
              Apply Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
