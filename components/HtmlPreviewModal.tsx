'use client';

import { useState } from 'react';
import { X, Copy, Check, Download, ExternalLink } from 'lucide-react';
import { VIP_ACCESS_KEY, type HackProduct } from '@/lib/store-data';
import { downloadHackWithWelcome } from '@/lib/html-downloader';

interface HtmlPreviewModalProps {
  product: HackProduct;
  onClose: () => void;
}

export default function HtmlPreviewModal({ product, onClose }: HtmlPreviewModalProps) {
  const [copied, setCopied] = useState(false);

  async function copyVipKey() {
    try {
      await navigator.clipboard.writeText(VIP_ACCESS_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} live panel`}
    >
      <div className="w-full max-w-5xl h-[88vh] rounded-2xl border border-slate-200 bg-white shadow-2xl flex flex-col overflow-hidden">
        <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold text-emerald-700 tracking-wide">
              WELCOME TO HACK STORE · ANIKET-SELER
            </p>
            <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 truncate">
              {product.name}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyVipKey}
              className="min-h-[40px] px-3.5 py-2 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 text-xs font-mono-tabular font-semibold inline-flex items-center gap-1.5 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Key' : `Key: ${VIP_ACCESS_KEY}`}</span>
            </button>

            <button
              type="button"
              onClick={() => downloadHackWithWelcome(product)}
              className="min-h-[40px] px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download HTML</span>
            </button>

            <a
              href={product.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:text-slate-900 bg-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>New Tab</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close panel preview"
              className="min-h-[40px] min-w-[40px] rounded-lg border border-slate-300 text-slate-600 hover:text-slate-900 bg-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-950">
          <iframe
            src={product.htmlUrl}
            title={product.name}
            className="w-full h-full border-0"
            allow="fullscreen"
          />
        </div>
      </div>
    </div>
  );
}
