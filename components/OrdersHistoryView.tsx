'use client';

import { useState } from 'react';
import {
  Receipt,
  Search,
  Copy,
  Check,
  Play,
  Download,
  FileText,
  ArrowRight,
} from 'lucide-react';
import {
  HACK_PRODUCTS,
  STORE_NAME,
  TELEGRAM_SUPPORT_HANDLE,
  type HackProduct,
} from '@/lib/store-data';
import type { OrderRecord } from '@/lib/auth-store';
import { downloadHackWithWelcome } from '@/lib/html-downloader';

interface OrdersHistoryViewProps {
  orders: OrderRecord[];
  onLaunchHtml: (product: HackProduct) => void;
  onGoToHacks: () => void;
}

export default function OrdersHistoryView({
  orders,
  onLaunchHtml,
  onGoToHacks,
}: OrdersHistoryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const totalSpent = orders.reduce((sum, o) => sum + o.price, 0);
  const filteredOrders = orders.filter((order) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      order.id.toLowerCase().includes(q) ||
      order.utrId.toLowerCase().includes(q) ||
      order.productName.toLowerCase().includes(q) ||
      order.payerName.toLowerCase().includes(q)
    );
  });

  async function copyKey(orderId: string, vipKey: string) {
    try {
      await navigator.clipboard.writeText(vipKey);
      setCopiedId(orderId);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  }

  function downloadReceipt(order: OrderRecord) {
    const text = [
      `${STORE_NAME} — OFFICIAL ORDER RECEIPT`,
      `=====================================`,
      `Order ID:      ${order.id}`,
      `Date:          ${new Date(order.createdAt).toLocaleString()}`,
      `Payer Name:    ${order.payerName}`,
      `Gmail:         ${order.userEmail}`,
      `Product:       ${order.productName}`,
      `Amount Paid:   ₹${order.price}`,
      `UTR Ref ID:    ${order.utrId}`,
      `Status:        ${order.status}`,
      `VIP Key:       ${order.vipKey}`,
      `TG Support:    ${TELEGRAM_SUPPORT_HANDLE}`,
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${order.id}-RECEIPT.txt`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(url);
    }, 100);
  }

  return (
    <main className="mx-auto max-w-[1200px] px-4 sm:px-8 pt-8 pb-28 space-y-8">
      {/* Header & Summary */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold text-emerald-700">Purchases &amp; Receipts</p>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 mt-1">
            Order History
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Access your verified UTR receipts, VIP keys, and downloadable HTML panels.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
            <p className="text-[11px] text-slate-500">Total Orders</p>
            <p className="font-mono-tabular text-lg font-bold text-slate-900">{orders.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
            <p className="text-[11px] text-slate-500">Total Spent</p>
            <p className="font-mono-tabular text-lg font-bold text-emerald-700">₹{totalSpent}</p>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by Order ID, 12-digit UTR, or Hack name..."
          className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
        />
      </section>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-12 text-center space-y-4">
          <Receipt className="w-10 h-10 text-slate-400 mx-auto" />
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {orders.length === 0 ? 'No Orders Placed Yet' : 'No Matching Orders Found'}
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {orders.length === 0
                ? 'Choose any Level Fixx plan in Hacks & Prices, complete UPI QR payment with your genuine 12-digit UTR, and it will appear here immediately.'
                : 'Clear your search filter to see all completed orders.'}
            </p>
          </div>
          {orders.length === 0 && (
            <button
              type="button"
              onClick={onGoToHacks}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Browse Hacks &amp; Prices</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </section>
      ) : (
        <section className="space-y-4">
          {filteredOrders.map((order) => {
            const product = HACK_PRODUCTS.find((p) => p.id === order.productId);
            return (
              <article
                key={order.id}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono-tabular font-bold text-slate-900">{order.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{new Date(order.createdAt).toLocaleString()}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-700 font-semibold">{order.status}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {order.productName}
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <span>
                      Payer: <strong className="text-slate-900">{order.payerName}</strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      UTR:{' '}
                      <strong className="font-mono-tabular text-emerald-700">{order.utrId}</strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Paid: <strong className="font-mono-tabular text-slate-900">₹{order.price}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => copyKey(order.id, order.vipKey)}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-xs font-mono-tabular font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === order.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedId === order.id ? 'Copied' : order.vipKey}</span>
                  </button>

                  {product && (
                    <>
                      <button
                        type="button"
                        onClick={() => onLaunchHtml(product)}
                        className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Launch</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => downloadHackWithWelcome(product)}
                        className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download HTML</span>
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => downloadReceipt(order)}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 hover:border-slate-400 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Receipt</span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}
