import React, { useEffect, useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  MoreVertical, 
  Search, 
  Bell, 
  History, 
  Cpu, 
  Brain,
  MessageSquare,
  FileText,
  Mail,
  Code2,
  Edit3,
  Filter
} from 'lucide-react';
import { motion } from 'motion/react';
import { api, Task } from '../api.ts';

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await api.getTasks();
        setTasks(data);
      } catch (error) {
        console.error("Failed to fetch tasks:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      await api.updateTaskStatus(id, status);
      setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  const aiSuggestedTasks = tasks.filter(t => t.status === 'Pending' && t.source_type !== 'Manual');
  const officialTasks = tasks.filter(t => t.status !== 'Pending' && t.status !== 'Ignored');

  return (
    <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
      {/* Top Header */}
      <header className="flex justify-between items-center w-full px-6 h-16 sticky top-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30">
        <div className="flex items-center gap-2">
          <h2 className="font-display font-bold text-lg tracking-tight text-primary">任務儀表板</h2>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-surface-container border border-outline-variant/30 px-3 py-1.5 text-on-surface-variant font-mono text-xs">
            <Search size={14} />
            <span>Search knowledge base...</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-1.5 text-on-surface-variant hover:text-primary-fixed-dim transition-all">
              <Bell size={20} />
              <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary-fixed-dim rounded-full" />
            </button>
            <button className="p-1.5 text-on-surface-variant hover:text-primary-fixed-dim transition-all">
              <History size={20} />
            </button>
          </div>

          <div className="flex items-center gap-4 border-l border-outline-variant/30 pl-6">
            <div className="flex flex-col items-end">
              <span className="font-mono text-[10px] text-on-surface-variant leading-none mb-1">AI Idle</span>
              <button className="px-3 py-1 border border-primary-fixed-dim/40 text-primary-fixed-dim font-mono text-[10px] uppercase hover:bg-primary-fixed-dim/10 transition-all">
                Sync Now
              </button>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop" 
              alt="Avatar" 
              className="w-8 h-8 border border-outline-variant/50 object-cover grayscale" 
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="p-6 md:p-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* AI Suggestions Section */}
          <section className="bg-surface-container-low/50 border border-primary-fixed-dim/20 p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
              <Brain size={120} className="text-primary-fixed-dim" />
            </div>
            
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary-fixed-dim animate-pulse" />
                <h2 className="font-display font-semibold text-lg text-primary uppercase tracking-tight">AI 建議任務</h2>
              </div>
              <span className="font-mono text-[10px] text-on-surface-variant bg-surface-container px-2 py-1 border border-outline-variant/30">
                {aiSuggestedTasks.length} New Extracted
              </span>
            </div>
            
            <p className="font-sans text-sm text-on-surface-variant mb-6 relative z-10">
              Neural network has identified potential action items from your recent communications.
            </p>

            <div className="flex flex-col gap-3 relative z-10">
              {aiSuggestedTasks.length === 0 && !loading && <p className="text-xs text-on-surface-variant font-mono">No new AI suggestions.</p>}
              {aiSuggestedTasks.map((item) => (
                <div key={item.id} className="bg-surface-container-low border border-outline-variant/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-primary-fixed-dim/30 transition-colors">
                  <div>
                    <h3 className="font-display font-medium text-sm text-on-surface mb-2 tracking-tight">{item.content}</h3>
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 border border-outline-variant/40 font-mono text-[9px] text-on-surface-variant flex items-center gap-1.5 uppercase">
                        {item.source_type === 'File' ? <FileText size={10}/> : <MessageSquare size={10} />}
                        來自 {item.source_type}: {item.source_ref}
                      </span>
                      <span className="font-mono text-[9px] text-on-surface-variant/50 uppercase">{new Date(item.created_at).toLocaleTimeString()}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleUpdateStatus(item.id, 'Todo')}
                      className="px-3 py-1.5 border border-primary-fixed-dim/40 text-primary-fixed-dim font-mono text-[10px] uppercase hover:bg-primary-fixed-dim/10 hover:shadow-[0_0_10px_rgba(56,222,187,0.1)] transition-all"
                    >
                      確認轉入待辦
                    </button>
                    <button 
                      onClick={() => handleUpdateStatus(item.id, 'Ignored')}
                      className="px-3 py-1.5 border border-outline-variant/40 text-on-surface-variant font-mono text-[10px] uppercase hover:bg-surface-container-highest transition-colors"
                    >
                      忽略
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Official Todo List */}
          <section className="bg-surface-container-low/50 border border-outline-variant/20 p-6 flex-1 h-full">
            <div className="flex items-center justify-between mb-6 border-b border-outline-variant/30 pb-4">
              <h2 className="font-display font-semibold text-lg text-primary flex items-center gap-2 uppercase tracking-tight">
                <CheckCircle2 size={20} className="text-primary-fixed-dim" />
                正式待辦清單
              </h2>
            </div>

            <div className="flex flex-col gap-8">
              {/* High Priority */}
              {officialTasks.filter(t => t.priority === 'High').length > 0 && (
                <div>
                  <h4 className="font-mono text-[10px] font-semibold text-error mb-4 flex items-center gap-2 uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 bg-error" /> 高優先級
                  </h4>
                  <div className="border-t border-outline-variant/20">
                    {officialTasks.filter(t => t.priority === 'High').map(t => (
                      <div key={t.id} className="group flex items-start gap-4 py-4 border-b border-outline-variant/20 hover:bg-white/[0.02] transition-colors">
                        <div className="pt-0.5">
                          <div 
                            onClick={() => handleUpdateStatus(t.id, 'Done')}
                            className={`w-4 h-4 border ${t.status === 'Done' ? 'bg-primary-fixed-dim border-primary-fixed-dim' : 'border-outline-variant'} cursor-pointer hover:border-primary-fixed-dim transition-colors`} 
                          />
                        </div>
                        <div className="flex-1">
                          <p className={`font-sans text-sm text-on-surface leading-snug ${t.status === 'Done' ? 'line-through opacity-50' : ''}`}>{t.content}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="px-1.5 py-0.5 border border-outline-variant/30 font-mono text-[9px] text-on-surface-variant flex items-center gap-1.5 uppercase">
                              {t.source_type === 'File' ? <FileText size={10}/> : <Mail size={10} />} {t.source_type}: {t.source_ref}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Medium & Low Priority */}
              <div>
                <h4 className="font-mono text-[10px] font-semibold text-tertiary-fixed-dim mb-4 flex items-center gap-2 uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 bg-tertiary-fixed-dim" /> 其他任務
                </h4>
                <div className="border-t border-outline-variant/20">
                  {officialTasks.filter(t => t.priority !== 'High').map(t => (
                    <div key={t.id} className="group flex items-start gap-4 py-4 border-b border-outline-variant/20 hover:bg-white/[0.02] transition-colors">
                      <div className="pt-0.5">
                        <div 
                          onClick={() => handleUpdateStatus(t.id, 'Done')}
                          className={`w-4 h-4 border ${t.status === 'Done' ? 'bg-primary-fixed-dim border-primary-fixed-dim' : 'border-outline-variant'} cursor-pointer hover:border-primary-fixed-dim transition-colors`} 
                        />
                      </div>
                      <div className="flex-1">
                        <p className={`font-sans text-sm text-on-surface ${t.status === 'Done' ? 'line-through opacity-50' : ''}`}>{t.content}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="px-1.5 py-0.5 border border-outline-variant/30 font-mono text-[9px] text-on-surface-variant flex items-center gap-1.5 uppercase">
                            <Edit3 size={10} /> {t.source_type}: {t.source_ref}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Progress Overview */}
          <section className="bg-surface-container-low/50 border border-outline-variant/20 p-6 flex flex-col">
            <h2 className="font-display font-semibold text-lg text-primary mb-8 tracking-tight uppercase">今日進度概覽</h2>
            
            <div className="flex justify-center mb-8">
              <div className="relative w-40 h-40 flex items-center justify-center">
                {/* SVG Progress Ring */}
                <svg className="absolute w-full h-full transform -rotate-90">
                  <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="4" className="text-outline-variant/30" />
                  <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="4" className="text-primary-fixed-dim drop-shadow-[0_0_8px_rgba(56,222,187,0.4)]" strokeDasharray="440" strokeDashoffset={440 - (440 * (officialTasks.filter(t => t.status === 'Done').length / (officialTasks.length || 1)))} />
                </svg>
                <div className="text-center z-10">
                  <span className="block font-display font-bold text-4xl text-primary leading-none">
                    {Math.round((officialTasks.filter(t => t.status === 'Done').length / (officialTasks.length || 1)) * 100)}<span className="text-base font-mono text-primary-fixed-dim">%</span>
                  </span>
                  <span className="font-mono text-[9px] text-on-surface-variant uppercase tracking-[0.2em] mt-1">Completion</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-outline-variant/20 pt-6">
              <div className="text-center p-4 bg-surface/30 border border-outline-variant/10">
                <span className="block font-mono text-[9px] text-on-surface-variant uppercase mb-2">已完成任務</span>
                <span className="font-display font-bold text-2xl text-primary">{officialTasks.filter(t => t.status === 'Done').length}</span>
              </div>
              <div className="text-center p-4 bg-surface/30 border border-outline-variant/10">
                <span className="block font-mono text-[9px] text-on-surface-variant uppercase mb-2">待處理任務</span>
                <span className="font-display font-bold text-2xl text-tertiary-fixed-dim">{officialTasks.filter(t => t.status !== 'Done').length}</span>
              </div>
            </div>
          </section>

          {/* System Status Telemetry */}
          <section className="bg-surface-container-low/50 border border-outline-variant/20 p-6 flex flex-col">
            <h3 className="font-mono text-[9px] text-on-surface-variant mb-6 uppercase tracking-[0.3em]">System Telemetry</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between font-mono text-[9px] text-on-surface-variant uppercase mb-2">
                  <span>Cognitive Load</span>
                  <span className="text-primary-fixed-dim">42%</span>
                </div>
                <div className="h-1 w-full bg-surface-container-highest">
                  <div className="h-full bg-primary-fixed-dim w-[42%] shadow-[0_0_8px_rgba(56,222,187,0.4)]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-mono text-[9px] text-on-surface-variant uppercase mb-2">
                  <span>Data Sync Status</span>
                  <span>Synced</span>
                </div>
                <div className="h-1 w-full bg-surface-container-highest">
                  <div className="h-full bg-primary-fixed-dim/40 w-full" />
                </div>
              </div>
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}
