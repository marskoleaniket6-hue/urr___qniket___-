'use client';

import { useState } from 'react';
import {
  User,
  LogOut,
  KeyRound,
  Copy,
  Check,
  Send,
  ShieldCheck,
  Lock,
  HelpCircle,
  Play,
  Download,
} from 'lucide-react';
import {
  HACK_PRODUCTS,
  TELEGRAM_SUPPORT_HANDLE,
  TELEGRAM_SUPPORT_URL,
  VIP_ACCESS_KEY,
  type HackProduct,
} from '@/lib/store-data';
import {
  changeUserPassword,
  updateUserProfile,
  type OrderRecord,
  type UserAccount,
} from '@/lib/auth-store';
import { downloadHackWithWelcome } from '@/lib/html-downloader';

interface ProfileViewProps {
  user: UserAccount;
  orders: OrderRecord[];
  onUserUpdated: (user: UserAccount) => void;
  onLogout: () => void;
  onLaunchHtml: (product: HackProduct) => void;
  onBuyProduct: (product: HackProduct) => void;
}

export default function ProfileView({
  user,
  orders,
  onUserUpdated,
  onLogout,
  onLaunchHtml,
  onBuyProduct,
}: ProfileViewProps) {
  const [displayName, setDisplayName] = useState(user.name);
  const [defaultPayerName, setDefaultPayerName] = useState(user.defaultPayerName || '');
  const [telegramHandle, setTelegramHandle] = useState(user.telegramHandle || '');
  const [profileSavedMsg, setProfileSavedMsg] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwMessage, setPwMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const unlockedIds = new Set(orders.map((o) => o.productId));
  const totalSpent = orders.reduce((sum, o) => sum + o.price, 0);

  async function copyValue(id: string, val: string) {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  }

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    const updated = updateUserProfile(user.email, {
      name: displayName,
      defaultPayerName,
      telegramHandle,
    });
    if (updated) {
      onUserUpdated(updated);
      setProfileSavedMsg('Profile preferences saved.');
      setTimeout(() => setProfileSavedMsg(''), 2500);
    }
  }

  async function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPwMessage(null);
    const res = await changeUserPassword(user.email, currentPassword, newPassword);
    if (!res.ok) {
      setPwMessage({ type: 'err', text: res.error });
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setPwMessage({ type: 'ok', text: 'Password changed successfully.' });
  }

  return (
    <main className="mx-auto max-w-[1200px] px-4 sm:px-8 pt-8 pb-28 space-y-8">
      {/* 1. Full-Screen Profile Header */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0">
            <User className="w-8 h-8" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500">
              Account ID: <span className="font-mono-tabular">{user.id}</span> · Joined{' '}
              {new Date(user.createdAt).toLocaleDateString()}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 truncate mt-0.5">
              {user.name}
            </h1>
            <p className="text-sm text-slate-600 truncate">{user.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => copyValue('vip', VIP_ACCESS_KEY)}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-xs font-mono-tabular font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            {copiedId === 'vip' ? (
              <Check className="w-4 h-4 text-emerald-600" />
            ) : (
              <KeyRound className="w-4 h-4" />
            )}
            <span>{copiedId === 'vip' ? 'Copied Key' : `VIP Key: ${VIP_ACCESS_KEY}`}</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 bg-white hover:border-red-300 hover:text-red-700 text-slate-700 text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </section>

      {/* 2. Account KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Member Tier</p>
          <p className="font-display text-xl font-bold text-emerald-700 mt-1">
            {unlockedIds.size > 0 ? 'VIP Buyer' : 'Registered'}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Unlocked Hacks</p>
          <p className="font-mono-tabular text-xl font-bold text-slate-900 mt-1">
            {unlockedIds.size} / {HACK_PRODUCTS.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Total Invested</p>
          <p className="font-mono-tabular text-xl font-bold text-slate-900 mt-1">₹{totalSpent}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs text-slate-500">Referral Code</p>
          <button
            type="button"
            onClick={() => copyValue('ref', user.referralCode)}
            className="font-mono-tabular text-lg font-bold text-slate-900 hover:text-emerald-700 mt-1 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{user.referralCode}</span>
            {copiedId === 'ref' ? (
              <Check className="w-4 h-4 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-slate-400" />
            )}
          </button>
        </div>
      </section>

      {/* 3. My Software Access Status */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900">
          My Software Access Status
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HACK_PRODUCTS.map((product) => {
            const unlocked = unlockedIds.has(product.id);
            return (
              <div
                key={product.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500">{product.category}</span>
                    <span
                      className={`font-semibold ${
                        unlocked ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {unlocked ? 'Active' : `₹${product.price}`}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 mt-1">
                    {product.name}
                  </h3>
                </div>

                {unlocked ? (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onLaunchHtml(product)}
                      className="min-h-[40px] px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Open</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadHackWithWelcome(product)}
                      className="min-h-[40px] px-3 py-2 rounded-xl border border-slate-300 hover:border-slate-400 text-slate-900 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-600" />
                      <span>HTML</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onBuyProduct(product)}
                    className="min-h-[40px] w-full px-4 py-2 rounded-xl border border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Unlock for ₹{product.price}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Profile Settings & Security */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleSaveProfile}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-emerald-600" />
            <h2 className="font-display text-lg font-bold text-slate-900">Profile Settings</h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Display Name
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
              className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Saved UPI Payer Name
            </label>
            <input
              type="text"
              value={defaultPayerName}
              onChange={(e) => setDefaultPayerName(e.target.value)}
              placeholder="Default name used on UPI payments"
              className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Telegram Handle (optional)
            </label>
            <input
              type="text"
              value={telegramHandle}
              onChange={(e) => setTelegramHandle(e.target.value)}
              placeholder="@username"
              className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {profileSavedMsg && (
            <p className="text-xs font-semibold text-emerald-700">{profileSavedMsg}</p>
          )}

          <button
            type="submit"
            className="min-h-[42px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
          >
            Save Profile Changes
          </button>
        </form>

        <form
          onSubmit={handlePasswordSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600" />
            <h2 className="font-display text-lg font-bold text-slate-900">Account Security</h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              minLength={6}
              required
              className="w-full min-h-[42px] px-3.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {pwMessage && (
            <p
              className={`text-xs font-semibold ${
                pwMessage.type === 'ok' ? 'text-emerald-700' : 'text-red-700'
              }`}
            >
              {pwMessage.text}
            </p>
          )}

          <button
            type="submit"
            className="min-h-[42px] px-5 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 text-slate-900 text-sm font-semibold cursor-pointer"
          >
            Update Account Password
          </button>
        </form>
      </section>

      {/* 5. Activation Guide & Telegram Support */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="w-4 h-4" />
            <span>Trusted &amp; Secure · Official Help Desk</span>
          </div>
          <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-slate-600" />
            <span>Need Activation Help or UTR Assistance?</span>
          </h2>
          <p className="text-sm text-slate-600">
            Download any unlocked HTML panel, open it in your browser (you will see{' '}
            <strong>WELCOME TO HACK STORE</strong>), and enter key{' '}
            <span className="font-mono-tabular font-semibold text-slate-900">{VIP_ACCESS_KEY}</span>.
          </p>
        </div>

        <a
          href={TELEGRAM_SUPPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[46px] px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" />
          <span>Telegram: {TELEGRAM_SUPPORT_HANDLE}</span>
        </a>
      </section>
    </main>
  );
}
