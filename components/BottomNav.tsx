'use client';

import { Store, Cpu, Receipt, User } from 'lucide-react';
import type { ActiveTab } from './Header';

interface BottomNavProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
  ordersCount: number;
}

export default function BottomNav({ activeTab, onChangeTab, ordersCount }: BottomNavProps) {
  const items: { id: ActiveTab; label: string; icon: typeof Store; count?: number }[] = [
    { id: 'store', label: 'Store', icon: Store },
    { id: 'hacks', label: 'Hacks', icon: Cpu },
    { id: 'orders', label: 'Orders', icon: Receipt, count: ordersCount },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav
      aria-label="Primary store navigation"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto max-w-[640px] px-2 h-16 grid grid-cols-4 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeTab(item.id)}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl transition-colors cursor-pointer relative ${
                isActive
                  ? 'text-emerald-700 font-semibold'
                  : 'text-slate-500 hover:text-slate-900 font-medium'
              }`}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.count !== undefined && item.count > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-emerald-600 text-white text-[10px] font-mono-tabular font-bold flex items-center justify-center">
                    {item.count}
                  </span>
                )}
              </div>
              <span className="text-[11px] leading-none whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
