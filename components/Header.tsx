'use client';

import { STORE_NAME, TELEGRAM_SUPPORT_URL } from '@/lib/store-data';

export type ActiveTab = 'store' | 'hacks' | 'orders' | 'profile';

interface HeaderProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
  ordersCount: number;
}

export default function Header({ activeTab, onChangeTab, ordersCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onChangeTab('store')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {STORE_NAME}
        </button>

        {/* Zone 2: 4 Concise Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => onChangeTab('store')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'store' ? 'text-slate-900 font-semibold' : 'hover:text-slate-900'
            }`}
          >
            Store
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('hacks')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'hacks' ? 'text-slate-900 font-semibold' : 'hover:text-slate-900'
            }`}
          >
            Hacks &amp; Prices
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('orders')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'orders' ? 'text-slate-900 font-semibold' : 'hover:text-slate-900'
            }`}
          >
            Order History ({ordersCount})
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('profile')}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'profile' ? 'text-slate-900 font-semibold' : 'hover:text-slate-900'
            }`}
          >
            Profile
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={TELEGRAM_SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center transition-colors whitespace-nowrap shrink-0"
          >
            TG Support
          </a>
        </div>
      </div>
    </header>
  );
}
