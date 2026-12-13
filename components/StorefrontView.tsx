'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  TrendingUp,
  Play,
  Download,
  Copy,
  Check,
  Send,
  CheckCircle2,
  ArrowRight,
  KeyRound,
  Star,
  ChevronDown,
} from 'lucide-react';
import {
  HACK_PRODUCTS,
  HERO_BANNER_IMAGE,
  REAL_PROFIT_PROOFS,
  STORE_FAQS,
  STORE_NAME,
  STORE_REVIEWS,
  TELEGRAM_SUPPORT_HANDLE,
  TELEGRAM_SUPPORT_URL,
  VIP_ACCESS_KEY,
  type HackProduct,
} from '@/lib/store-data';
import type { OrderRecord } from '@/lib/auth-store';
import { downloadHackWithWelcome } from '@/lib/html-downloader';

interface StorefrontViewProps {
  orders: OrderRecord[];
  onBuyProduct: (product: HackProduct) => void;
  onLaunchHtml: (product: HackProduct) => void;
  onOpenHacksTab: () => void;
  onOpenOrdersTab: () => void;
}

export default function StorefrontView({
  orders,
  onBuyProduct,
  onLaunchHtml,
  onOpenHacksTab,
  onOpenOrdersTab,
}: StorefrontViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const unlockedIds = new Set(orders.map((o) => o.productId));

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
    <main className="mx-auto max-w-[1200px] px-4 sm:px-8 pt-8 pb-28 space-y-16">
      {/* 1. Storefront Hero Split */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="text-emerald-700 font-semibold">{STORE_NAME}</span>
                <span aria-hidden="true">·</span>
                <span>Trusted &amp; Secure</span>
                <span aria-hidden="true">·</span>
                <span>4.9 / 5.0 Verified Store</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 leading-[1.1] text-balance">
                Precision Level-Fixx Software for Colour Trading
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Select from our three verified prediction systems, scan the official UPI QR code,
                verify your genuine 12-digit UTR number, and unlock your HTML software instantly
                with key{' '}
                <span className="font-mono-tabular text-slate-900 font-semibold">
                  {VIP_ACCESS_KEY}
                </span>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenHacksTab}
                className="min-h-[44px] px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Hacks &amp; Prices</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenOrdersTab}
                className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:border-slate-400 text-slate-800 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Order History ({orders.length})</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
            <Image
              src={HERO_BANNER_IMAGE}
              alt="ANIKET-SELER colour trading analytics desk"
              fill
              priority
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-emerald-400 font-medium">Instant Digital Delivery</p>
                <p className="font-display text-lg font-bold text-white">
                  3 Verified Level-Fixx Plans
                </p>
              </div>
              <a
                href={TELEGRAM_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-4 py-2 rounded-lg bg-white text-slate-900 hover:bg-slate-100 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5 text-emerald-600" />
                <span>{TELEGRAM_SUPPORT_HANDLE}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Store Highlights Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">Plans Range</p>
            <p className="font-mono-tabular text-xl font-bold text-slate-900 mt-1">₹350 – ₹800</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">UTR Verification</p>
            <p className="font-display text-xl font-bold text-emerald-700 mt-1">Instant &amp; Strict</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">Universal Key</p>
            <p className="font-mono-tabular text-xl font-bold text-slate-900 mt-1">
              {VIP_ACCESS_KEY}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs text-slate-500">Merchant Status</p>
            <p className="font-display text-xl font-bold text-slate-900 mt-1">Trusted &amp; Secure</p>
          </div>
        </div>
      </section>

      {/* 2. Featured Collection Grid: 3 Level Fixx Packages */}
      <section id="catalog" className="space-y-6 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold text-emerald-700">Official Software Catalog</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Featured Level-Fixx Hacks
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenHacksTab}
            className="text-sm font-semibold text-emerald-700 hover:underline cursor-pointer text-left sm:text-right"
          >
            Open Full Hacks &amp; Pricing Tab →
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {HACK_PRODUCTS.map((product) => {
            const isUnlocked = unlockedIds.has(product.id);
            return (
              <motion.article
                key={product.id}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.16 }}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Exact User Screenshot Frame */}
                  <div className="relative h-72 w-full bg-slate-950 border-b border-slate-200 overflow-hidden">
                    <Image
                      src={product.screenshotImage}
                      alt={`${product.name} real profit screenshot`}
                      fill
                      referrerPolicy="no-referrer"
                      className="object-contain p-2"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[11px] text-slate-300">{product.realProfitPeriod}</p>
                        <p className="font-mono-tabular text-2xl font-bold text-emerald-400">
                          {product.realProfitAmount}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] text-slate-300">{product.roundsVerified}</p>
                        <p className="font-mono-tabular text-xs font-semibold text-white">
                          {product.realWinRate} Win Rate
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Clean Product Info */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-slate-500">
                          {product.category} ·{' '}
                          <span className={isUnlocked ? 'text-emerald-700 font-semibold' : ''}>
                            {isUnlocked ? 'Unlocked' : 'Instant Delivery'}
                          </span>
                        </p>
                        <h3 className="font-display text-lg font-bold text-slate-900 mt-1">
                          {product.name}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xs text-slate-400 line-through font-mono-tabular">
                          ₹{product.originalPrice}
                        </p>
                        <p className="font-mono-tabular text-2xl font-bold text-slate-900">
                          ₹{product.price}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

                    <ul className="space-y-2 pt-3 border-t border-slate-100">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-6 pb-6 pt-2">
                  {!isUnlocked ? (
                    <button
                      type="button"
                      onClick={() => onBuyProduct(product)}
                      className="w-full min-h-[46px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>Buy Now</span>
                      <span className="font-mono-tabular font-bold">₹{product.price} →</span>
                    </button>
                  ) : (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs">
                        <span className="inline-flex items-center gap-1.5 text-slate-900 font-mono-tabular font-semibold">
                          <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                          <span>{VIP_ACCESS_KEY}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => copyKey(product.id)}
                          className="text-emerald-700 hover:underline font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedId === product.id ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Key</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => onLaunchHtml(product)}
                          className="min-h-[42px] px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>Open Panel</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => downloadHackWithWelcome(product)}
                          className="min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-slate-900 font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Download HTML</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 3. Verified Real Profit Ledger */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold text-emerald-700">Live Result Tracking</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Verified Real Profit Outcomes
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span>Matched directly to uploaded screenshots</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REAL_PROFIT_PROOFS.map((proof) => {
            const matched = HACK_PRODUCTS.find((p) => p.id === proof.productId);
            return (
              <div
                key={proof.id}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-500">{proof.gameMode}</p>
                    <h3 className="font-display text-base font-bold text-slate-900 mt-1">
                      {proof.productLabel}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[11px] text-slate-500">Real Profit</p>
                    <p className="font-mono-tabular text-xl font-bold text-emerald-700">
                      {proof.realProfit}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {proof.highlightNote}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200 text-xs">
                  <span className="text-slate-600 font-medium">{proof.roundsWon}</span>
                  {matched && (
                    <button
                      type="button"
                      onClick={() =>
                        unlockedIds.has(matched.id) ? onLaunchHtml(matched) : onBuyProduct(matched)
                      }
                      className="text-emerald-700 hover:underline font-semibold cursor-pointer"
                    >
                      {unlockedIds.has(matched.id)
                        ? 'Launch Tool →'
                        : `Get for ₹${matched.price} →`}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Buyer Reviews + FAQ */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div>
            <p className="text-xs font-semibold text-emerald-700">Customer Feedback</p>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Recent Verified Buyer Reviews
            </h2>
          </div>

          <div className="space-y-3">
            {STORE_REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {rev.buyerName} · <span className="font-normal text-slate-500">{rev.city}</span>
                    </p>
                    <p className="text-xs text-slate-500">{rev.planName}</p>
                  </div>
                  <span className="font-mono-tabular text-xs font-bold text-emerald-700">
                    {rev.realProfitEarned}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{rev.comment}</p>
                <div className="flex items-center gap-1 text-amber-500">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div>
            <p className="text-xs font-semibold text-emerald-700">Store Help &amp; Answers</p>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200 overflow-hidden">
            {STORE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="p-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-slate-900">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Store Footer */}
      <footer className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
        <div className="space-y-1">
          <p className="font-display text-sm font-bold text-slate-900">{STORE_NAME}</p>
          <p className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Trusted &amp; Secure · Official Colour Trading Software Store</span>
          </p>
        </div>

        <a
          href={TELEGRAM_SUPPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-slate-800 hover:text-emerald-700 font-semibold transition-colors"
        >
          <Send className="w-3.5 h-3.5 text-emerald-600" />
          <span>TG Support: {TELEGRAM_SUPPORT_HANDLE}</span>
        </a>
      </footer>
    </main>
  );
}
