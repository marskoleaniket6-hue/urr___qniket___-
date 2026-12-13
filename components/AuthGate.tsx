'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  Send,
  CheckCircle2,
} from 'lucide-react';
import {
  HERO_BANNER_IMAGE,
  STORE_NAME,
  TELEGRAM_SUPPORT_HANDLE,
  TELEGRAM_SUPPORT_URL,
} from '@/lib/store-data';
import { loginUser, registerUser, type UserAccount } from '@/lib/auth-store';

interface AuthGateProps {
  onSuccess: (user: UserAccount) => void;
}

export default function AuthGate({ onSuccess }: AuthGateProps) {
  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (mode === 'register') {
        const res = await registerUser({ name, email, password });
        if (!res.ok) {
          setError(res.error);
          return;
        }
        onSuccess(res.user);
      } else {
        const res = await loginUser({ email, password });
        if (!res.ok) {
          setError(res.error);
          return;
        }
        onSuccess(res.user);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-8 py-8 lg:py-12 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 w-full items-stretch">
          {/* Left Storefront Overview Card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
          >
            <div className="relative h-56 sm:h-72 lg:h-80 w-full bg-slate-900">
              <Image
                src={HERO_BANNER_IMAGE}
                alt="ANIKET-SELER digital trading software storefront"
                fill
                priority
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <p className="text-xs font-semibold text-emerald-400">
                  {STORE_NAME} · Official Software Store
                </p>
                <h1 className="font-display text-2xl sm:text-4xl font-bold text-white mt-1 leading-tight text-balance">
                  Colour Trading Prediction Store &amp; Verified Key Vault
                </h1>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col gap-6">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Create your account with your Gmail address first to enter{' '}
                <strong className="text-slate-900">{STORE_NAME}</strong>. Browse our 3 verified
                Level Fixx plans, view real profit histories, pay safely via UPI QR, and access
                every HTML tool in your private Order History.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                  <p className="text-xs text-slate-500">1. 1 Leval Fixx</p>
                  <p className="font-mono-tabular text-lg font-bold text-slate-900 mt-0.5">₹800</p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                  <p className="text-xs text-slate-500">2. 2 Leval Fixx</p>
                  <p className="font-mono-tabular text-lg font-bold text-slate-900 mt-0.5">₹600</p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                  <p className="text-xs text-slate-500">3. 3 Leval Fixx</p>
                  <p className="font-mono-tabular text-lg font-bold text-slate-900 mt-0.5">₹350</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 text-xs">
                <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Trusted &amp; Secure · Instant HTML Delivery</span>
                </div>
                <a
                  href={TELEGRAM_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-emerald-700 font-medium transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-emerald-600" />
                  <span>TG Support: {TELEGRAM_SUPPORT_HANDLE}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Auth Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.04 }}
            className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white shadow-sm p-6 sm:p-8 flex flex-col justify-center"
          >
            <div className="mb-6">
              <p className="text-xs font-semibold text-emerald-700">Customer Access Portal</p>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                {mode === 'register' ? 'Register Gmail Account' : 'Sign In to Store'}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {mode === 'register'
                  ? 'Register with your Gmail and password to open the store.'
                  : 'Log in with your registered Gmail account and password.'}
              </p>
            </div>

            {/* Segmented Mode Toggle */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'register'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Register First
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mode === 'login'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Login
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                      className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Gmail Account
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="yourname@gmail.com"
                    required
                    className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    required
                    minLength={6}
                    className="w-full min-h-[44px] pl-10 pr-11 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[46px] rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>
                  {submitting
                    ? 'Please wait...'
                    : mode === 'register'
                      ? 'Complete Registration & Open Store'
                      : 'Login & Open Store'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-5 space-y-2 pt-5 border-t border-slate-200 text-xs text-slate-500">
              <div className="flex items-center gap-2 text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Your orders and VIP keys are saved to your account.</span>
              </div>
              <div className="text-center pt-2">
                {mode === 'register' ? (
                  <span>
                    Already registered?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setError('');
                      }}
                      className="text-emerald-700 hover:underline font-semibold cursor-pointer"
                    >
                      Login here
                    </button>
                  </span>
                ) : (
                  <span>
                    Need an account?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setMode('register');
                        setError('');
                      }}
                      className="text-emerald-700 hover:underline font-semibold cursor-pointer"
                    >
                      Register with Gmail
                    </button>
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
