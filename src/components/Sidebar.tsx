import { Activity, BarChart3, FileJson, LayoutDashboard, Lightbulb, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import clsx from 'clsx';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems = [
    { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard },
    { id: 'architecture', label: 'Architecture & Flows', icon: Activity },
    { id: 'compliance', label: 'Compliance & Impact', icon: ShieldAlert },
    { id: 'innovations', label: 'Innovations Roadmap', icon: Lightbulb },
    { id: 'data', label: 'Data Explorer', icon: FileJson },
  ];

  return (
    <div className="w-64 border-r border-white/10 bg-black h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-white/10">
        <h1 className="font-display font-bold text-xl tracking-tight">GRA e-VAT</h1>
        <p className="text-xs text-white/50 mt-1 font-mono">Implementation Analysis</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={clsx(
                'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 relative',
                isActive ? 'text-white' : 'text-white/50 hover:text-white hover:bg-white/5'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 bg-white/10 rounded-xl"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <Icon className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="p-6 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
            <BarChart3 className="w-4 h-4 text-white/70" />
          </div>
          <div>
            <p className="text-xs font-medium">Act 1151 Ready</p>
            <p className="text-[10px] text-white/50 font-mono">v2.0.4-beta</p>
          </div>
        </div>
      </div>
    </div>
  );
}
