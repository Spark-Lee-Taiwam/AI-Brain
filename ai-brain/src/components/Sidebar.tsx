import React from 'react';
import { 
  LayoutDashboard, 
  Bot, 
  FileText, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Plus,
  Cpu
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'assistant', label: 'AI Assistant', icon: Bot },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const footerItems = [
    { id: 'docs', label: 'Docs', icon: HelpCircle },
    { id: 'logout', label: 'Logout', icon: LogOut },
  ];

  return (
    <nav className="flex flex-col h-screen w-64 fixed left-0 top-0 z-40 bg-surface-container-low/90 backdrop-blur-xl border-r border-outline-variant/20 p-4">
      {/* Brand Header */}
      <div className="flex items-center gap-3 px-2 mb-8 pb-4 border-b border-outline-variant/20">
        <div className="relative">
          <div className="w-10 h-10 bg-surface-container-highest border border-outline-variant/50 flex items-center justify-center relative overflow-hidden">
            <Cpu className="text-primary-fixed-dim w-6 h-6" />
            <div className="absolute inset-0 bg-primary-fixed-dim/5 mix-blend-overlay" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-primary-fixed-dim shadow-[0_0_8px_rgba(56,222,187,0.8)] animate-pulse" />
        </div>
        <div>
          <h1 className="font-display font-bold text-sm tracking-widest uppercase text-primary leading-tight">AI Brain</h1>
          <p className="font-mono text-[10px] text-on-surface-variant flex items-center gap-1 mt-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-fixed-dim shadow-[0_0_8px_rgba(56,222,187,0.8)]" />
            Neural Link: Active
          </p>
        </div>
      </div>

      {/* CTA Button */}
      <div className="px-2 mb-8">
        <button className="w-full h-12 flex items-center justify-center gap-2 border border-primary-fixed-dim/40 text-primary-fixed-dim font-mono text-xs uppercase tracking-wider hover:bg-primary-fixed-dim/10 hover:shadow-[0_0_15px_rgba(56,222,187,0.2)] transition-all duration-300">
          <Plus size={16} />
          New Analysis
        </button>
      </div>

      {/* Main Tabs */}
      <div className="flex-1 flex flex-col gap-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "flex items-center gap-4 px-4 py-3 text-sm transition-all duration-300 group",
              activeTab === item.id
                ? "bg-secondary-container/20 text-primary-fixed-dim border-r-2 border-primary-fixed-dim shadow-[0_0_15px_rgba(56,222,187,0.15)]"
                : "text-on-surface-variant opacity-70 hover:bg-surface-container-highest/50 hover:text-primary-fixed-dim hover:opacity-100 hover:translate-x-1"
            )}
          >
            <item.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", activeTab === item.id && "fill-current/10")} />
            <span className="font-mono text-xs font-medium tracking-tight">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Footer Tabs */}
      <div className="mt-auto flex flex-col gap-1 pt-4 border-t border-outline-variant/20">
        {footerItems.map((item) => (
          <button
            key={item.id}
            className="flex items-center gap-4 px-4 py-3 text-sm text-on-surface-variant opacity-70 hover:bg-surface-container-highest/50 hover:text-primary-fixed-dim transition-all duration-300 group"
          >
            <item.icon size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-mono text-xs font-medium tracking-tight">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
