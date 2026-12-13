'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Play,
  Download,
  Copy,
  Check,
  KeyRound,
  ShieldCheck,
} from 'lucide-react';
import { HACK_PRODUCTS, VIP_ACCESS_KEY, type HackProduct } from '@/lib/store-data';
import type { OrderRecord } from '@/lib/auth-store';
import { downloadHackWithWelcome } from '@/lib/html-downloader';

interface HacksCatalogViewProps {
  orders: OrderRecord[];
  onBuyProduct: (product: HackProduct) => void;
  onLaunchHtml: (product: HackProduct) => void;
}

export default function HacksCatalogView({
  orders,
  onBuyProduct,
  onLaunchHtml,
}: HacksCatalogViewProps) {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'budget'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const unlockedIds = new Set(orders.map((o) => o.productId));

  const visibleProducts = HACK_PRODUCTS.filter((p) => {
    if (filter === 'unlocked') return unlockedIds.has(p.id);
    if (filter === 'budget') return p.price <= 600;
    return true;
  });

  async function copyKey(productId: string) {
    try {
      await navigator.clipboard.writeText(VIP_ACCESS_KEY);
      setCopiedId(productId);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  }

  return (
    <main className="mx-auto max-w-[1200px] px-4 sm:px-8 pt-8 pb-28 space-y-8">
      {/* Header & Filter Bar */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold text-emerald-700">Official Price List</p>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-1">
            All Hacks &amp; Pricing Plans
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Select any Level Fixx package below to inspect real profit proof and unlock via UPI QR.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 self-start">
          {(
            [
              { id: 'all', label: 'All Hacks (3)' },
              { id: 'budget', label: 'Under ₹700' },
              { id: 'unlocked', label: `Unlocked (${unlockedIds.size})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === item.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* Quick Price Matrix Table */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {HACK_PRODUCTS.map((p) => (
            <div key={p.id} className="p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">{p.badgeText}</p>
                <p className="font-display text-base font-bold text-slate-900 mt-0.5">
                  {p.shortTitle}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono-tabular text-xl font-bold text-emerald-700">₹{p.price}</p>
                <p className="text-[11px] text-slate-500">{p.realProfitAmount} Real Profit</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Product Cards */}
      {visibleProducts.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center space-y-2">
          <p className="font-display text-lg font-bold text-slate-900">No Unlocked Hacks Yet</p>
          <p className="text-sm text-slate-600">
            Switch back to All Hacks and unlock your first Level Fixx software package.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {visibleProducts.map((product) => {
            const isUnlocked = unlockedIds.has(product.id);
            return (
              <article
                key={product.id}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* Left Screenshot Column */}
                <div className="lg:col-span-5 relative min-h-[280px] bg-slate-950 border-b lg:border-b-0 lg:border-r border-slate-200">
                  <Image
                    src={product.screenshotImage}
                    alt={`${product.name} real profit proof`}
                    fill
                    referrerPolicy="no-referrer"
                    className="object-contain p-3"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <span className="text-xs text-slate-300">{product.realProfitPeriod}</span>
                    <span className="font-mono-tabular text-lg font-bold text-emerald-400">
                      {product.realProfitAmount}
                    </span>
                  </div>
                </div>

                {/* Right Details & Buy Column */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-emerald-700">
                          {product.badgeText} · {product.realWinRate} Win Rate
                        </p>
                        <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                          {product.name}
                        </h2>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-slate-400 line-through font-mono-tabular">
                          ₹{product.originalPrice}
                        </p>
                        <p className="font-mono-tabular text-3xl font-bold text-slate-900">
                          ₹{product.price}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {product.highlights.map((item) => (
                        <div key={item} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Includes Key {VIP_ACCESS_KEY} &amp; HTML File</span>
                    </div>

                    {!isUnlocked ? (
                      <button
                        type="button"
                        onClick={() => onBuyProduct(product)}
                        className="min-h-[46px] px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Buy Now for ₹{product.price}</span>
                      </button>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => copyKey(product.id)}
                          className="min-h-[42px] px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-xs font-mono-tabular font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          {copiedId === product.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                          )}
                          <span>{copiedId === product.id ? 'Copied' : VIP_ACCESS_KEY}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onLaunchHtml(product)}
                          className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>Open Panel</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => downloadHackWithWelcome(product)}
                          className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-slate-900 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Download HTML</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
