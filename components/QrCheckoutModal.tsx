'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  X,
  CheckCircle2,
  Copy,
  Check,
  Download,
  Play,
  ShieldCheck,
  Send,
  QrCode,
  AlertTriangle,
} from 'lucide-react';
import qrCodeImage from '@/public/assets/aistudio/Screenshot_20261214-005926_6ff9add6.jpg';
import {
  TELEGRAM_SUPPORT_HANDLE,
  TELEGRAM_SUPPORT_URL,
  VIP_ACCESS_KEY,
  type HackProduct,
} from '@/lib/store-data';
import { createOrder, type OrderRecord, type UserAccount } from '@/lib/auth-store';
import { downloadHackWithWelcome } from '@/lib/html-downloader';

interface QrCheckoutModalProps {
  product: HackProduct;
  user: UserAccount;
  onClose: () => void;
  onOrderCreated: (order: OrderRecord) => void;
  onLaunchHtml: (product: HackProduct) => void;
}

function playAlertRing() {
  try {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return;
    const ctx = new AudioContextCtor();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.setValueAtTime(440, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } catch {
    // Ignore audio context restriction errors
  }
}

export default function QrCheckoutModal({
  product,
  user,
  onClose,
  onOrderCreated,
  onLaunchHtml,
}: QrCheckoutModalProps) {
  const [payerName, setPayerName] = useState(user.defaultPayerName || user.name || '');
  const [utrId, setUtrId] = useState('');
  const [error, setError] = useState('');
  const [shakeTrigger, setShakeTrigger] = useState(0);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);

  function handleConfirmPayment(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    const result = createOrder({
      userEmail: user.email,
      product,
      payerName,
      utrId,
    });

    if (!result.ok) {
      setError(result.error);
      setShakeTrigger((prev) => prev + 1);
      playAlertRing();
      return;
    }

    setCompletedOrder(result.order);
    onOrderCreated(result.order);
  }

  async function handleCopyKey() {
    try {
      await navigator.clipboard.writeText(VIP_ACCESS_KEY);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Checkout for ${product.name}`}
    >
      <div className="w-full max-w-3xl rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden my-auto text-slate-900">
        {/* Top Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50">
          <div className="min-w-0">
            <p className="text-xs text-emerald-700 font-semibold">
              {completedOrder ? 'Payment Verified · Access Unlocked' : 'Official UPI QR Checkout'}
            </p>
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 truncate">
              {product.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout modal"
            className="min-h-[40px] min-w-[40px] rounded-lg border border-slate-300 text-slate-600 hover:text-slate-900 hover:bg-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!completedOrder ? (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Left: Exact User-Provided QR Code */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col items-center">
              <div className="w-full flex items-center justify-between text-xs mb-3">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <QrCode className="w-4 h-4 text-emerald-600" />
                  <span>Scan Official UPI QR</span>
                </span>
                <span className="font-mono-tabular text-sm font-bold text-emerald-700">
                  Pay ₹{product.price}
                </span>
              </div>

              <div className="relative w-full max-w-[260px] aspect-square rounded-xl overflow-hidden border border-slate-300 bg-white shadow-sm">
                <Image
                  src={qrCodeImage}
                  alt="ANIKET-SELER official UPI payment QR code"
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              <p className="text-xs text-slate-600 text-center mt-3 leading-relaxed">
                Pay exact amount{' '}
                <strong className="text-slate-900 font-mono-tabular">₹{product.price}</strong> via
                PhonePe, GPay, Paytm, or BHIM, then submit your 12-digit UTR number.
              </p>

              <a
                href={qrCodeImage.src}
                download="ANIKET-SELER-PAYMENT-QR.jpg"
                className="mt-3 text-xs text-emerald-700 hover:underline inline-flex items-center gap-1.5 font-semibold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save QR Image</span>
              </a>
            </div>

            {/* Right: Payer Name & UTR Verification Form */}
            <form onSubmit={handleConfirmPayment} className="flex flex-col gap-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Selected Package</span>
                  <span className="text-slate-900 font-semibold">{product.shortTitle}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Payable Amount</span>
                  <span className="font-mono-tabular text-base font-bold text-slate-900">
                    ₹{product.price}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Registered Gmail</span>
                  <span className="text-slate-700 truncate max-w-[180px]">{user.email}</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-payer-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Your Name (as shown on UPI app)
                </label>
                <input
                  id="checkout-payer-name"
                  type="text"
                  value={payerName}
                  onChange={(e) => setPayerName(e.target.value)}
                  placeholder="Enter payer full name"
                  required
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-utr-id"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  12-Digit UPI UTR / Reference Number
                </label>
                <input
                  id="checkout-utr-id"
                  type="text"
                  inputMode="numeric"
                  maxLength={12}
                  value={utrId}
                  onChange={(e) => setUtrId(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter genuine 12-digit numeric UTR"
                  required
                  className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-slate-300 text-sm font-mono-tabular text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Fake, repeated, or sequential test numbers are automatically rejected.
                </p>
              </div>

              {error && (
                <div
                  key={shakeTrigger}
                  role="alert"
                  className="animate-utr-error rounded-xl bg-red-50 border border-red-300 px-3.5 py-3 text-xs font-semibold text-red-700 flex items-start gap-2.5"
                >
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full min-h-[46px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Verify Payment &amp; Unlock Hack
              </button>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Trusted &amp; Secure</span>
                </span>
                <a
                  href={TELEGRAM_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-700 hover:text-emerald-700 font-medium transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Help: {TELEGRAM_SUPPORT_HANDLE}</span>
                </a>
              </div>
            </form>
          </div>
        ) : (
          /* Unlocked Delivery Receipt View */
          <div className="p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display text-xl font-bold text-slate-900">
                    Welcome to Hack Store — Package Unlocked
                  </h4>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Order <span className="font-mono-tabular font-semibold text-slate-900">{completedOrder.id}</span>{' '}
                    · UTR <span className="font-mono-tabular font-semibold text-slate-900">{completedOrder.utrId}</span>
                  </p>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-slate-500">Paid Amount</p>
                <p className="font-mono-tabular text-xl font-bold text-emerald-700">
                  ₹{completedOrder.price}
                </p>
              </div>
            </div>

            {/* VIP Access Key Card */}
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-amber-800">
                  Your Universal VIP Access Key
                </p>
                <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-slate-900 tracking-wider mt-1">
                  {VIP_ACCESS_KEY}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Enter this key inside the hack panel lock screen to activate live predictions.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyKey}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedKey ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copiedKey ? 'Key Copied' : 'Copy Key'}</span>
              </button>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onLaunchHtml(product);
                }}
                className="min-h-[46px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Launch Hack Panel Now</span>
              </button>

              <button
                type="button"
                onClick={() => downloadHackWithWelcome(product)}
                className="min-h-[46px] px-5 py-3 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-slate-900 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-600" />
                <span>Download HTML File</span>
              </button>
            </div>

            <div className="text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
              <span>Saved automatically to your Orders History tab.</span>
              <a
                href={TELEGRAM_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:underline font-medium inline-flex items-center gap-1"
              >
                <Send className="w-3.5 h-3.5" />
                <span>TG Support: {TELEGRAM_SUPPORT_HANDLE}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
