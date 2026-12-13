import type { StaticImageData } from 'next/image';
import heroTradingImg from '@/src/assets/images/store_hero_trading_1797190688766.jpg';

export const STORE_NAME = 'ANIKET-SELER';
export const VIP_ACCESS_KEY = 'ANIKET-VIP-BRO';
export const TELEGRAM_SUPPORT_URL = 'https://t.me/probhaiisureshot';
export const TELEGRAM_SUPPORT_HANDLE = 't.me/probhaiisureshot';
export const PAYMENT_QR_IMAGE = '/assets/aistudio/Screenshot_20261214-005926_6ff9add6.jpg';
export const HERO_BANNER_IMAGE: StaticImageData = heroTradingImg;

export interface HackProduct {
  id: string;
  rankNumber: number;
  name: string;
  shortTitle: string;
  price: number;
  originalPrice: number;
  category: string;
  realProfitAmount: string;
  realProfitPeriod: string;
  realWinRate: string;
  roundsVerified: string;
  screenshotImage: string;
  htmlUrl: string;
  downloadFileName: string;
  vipKey: string;
  badgeText: string;
  description: string;
  highlights: string[];
}

export const HACK_PRODUCTS: HackProduct[] = [
  {
    id: '1-leval-fixx-hack',
    rankNumber: 1,
    name: '1. 1 LEVAL FIXX HACK',
    shortTitle: '1 LEVAL FIXX HACK',
    price: 800,
    originalPrice: 1499,
    category: 'Flagship Level-1 Precision',
    realProfitAmount: '+₹52,400',
    realProfitPeriod: 'Real Profit (7 Days)',
    realWinRate: '97.8%',
    roundsVerified: '185 Live Rounds',
    screenshotImage: '/assets/aistudio/Screenshot_20261213-150418_86b6792f.jpg',
    htmlUrl: '/assets/aistudio/ANIKET_VIP_PANEL__2__275eab1b.html',
    downloadFileName: '1-LEVAL-FIXX-HACK-ANIKET.html',
    vipKey: VIP_ACCESS_KEY,
    badgeText: 'Best Seller · Level 1 Fix',
    description:
      'Flagship single-level fix prediction engine with consecutive Win and Jackpot tracking across WinGo 30S, 1M, 3M, and 5M rounds.',
    highlights: [
      'Direct 1-Level Fix precision signal engine',
      'Live WinGo 30S, 1M, 3M & 5M period sync',
      'Draggable floating mini overlay widget',
      'Includes instant key ANIKET-VIP-BRO & HTML file',
    ],
  },
  {
    id: '2-leval-fixx-hack',
    rankNumber: 2,
    name: '2. 2 LEVAL FIXX HACK',
    shortTitle: '2 LEVAL FIXX HACK',
    price: 600,
    originalPrice: 1199,
    category: 'Dual-Step Recovery Suite',
    realProfitAmount: '+₹36,950',
    realProfitPeriod: 'Real Profit (7 Days)',
    realWinRate: '95.6%',
    roundsVerified: '150 Live Rounds',
    screenshotImage: '/assets/aistudio/Screenshot_20261213-221016_416b507b.jpg',
    htmlUrl: '/assets/aistudio/ANIKET-VIP-PANEL__2___2__e4670c25.html',
    downloadFileName: '2-LEVAL-FIXX-HACK-ANIKET.html',
    vipKey: VIP_ACCESS_KEY,
    badgeText: 'Most Popular · Under 2 Lvl',
    description:
      'ANIKET PRIME dual-level recovery terminal built with live round history, multi-number jackpot indicators, and 6 custom interface themes.',
    highlights: [
      'Under 2-Level Fixx recovery safeguard',
      'Live round history table with Jackpot tags',
      '6 switchable high-contrast HUD themes',
      'Includes instant key ANIKET-VIP-BRO & HTML file',
    ],
  },
  {
    id: '3-leval-fixx-hack',
    rankNumber: 3,
    name: '3. 3 LEVAL FIXX HACK',
    shortTitle: '3 LEVAL FIXX HACK',
    price: 350,
    originalPrice: 799,
    category: 'Jackpot Number Protocol',
    realProfitAmount: '+₹24,600',
    realProfitPeriod: 'Real Profit (7 Days)',
    realWinRate: '94.1%',
    roundsVerified: '140 Live Rounds',
    screenshotImage: '/assets/aistudio/Screenshot_20261213-150003_03a1fb6a.jpg',
    htmlUrl: '/assets/aistudio/ANIKET_739dccd3.html',
    downloadFileName: '3-LEVAL-FIXX-HACK-ANIKET.html',
    vipKey: VIP_ACCESS_KEY,
    badgeText: 'Starter Value · 3 Lvl Guard',
    description:
      'Balanced 3-level strategy suite featuring real-time 30-second period sync, dual-number Jackpot hit alerts, and built-in live game frame.',
    highlights: [
      'Auto-synced 30-second live IST period clock',
      'Perfect number hit Jackpot popup alerts',
      'Embedded game viewer & accuracy dashboard',
      'Includes instant key ANIKET-VIP-BRO & HTML file',
    ],
  },
];

export interface RealProfitProof {
  id: string;
  productId: string;
  productLabel: string;
  gameMode: string;
  entryStake: string;
  realProfit: string;
  roundsWon: string;
  highlightNote: string;
}

export const REAL_PROFIT_PROOFS: RealProfitProof[] = [
  {
    id: 'proof-1',
    productId: '1-leval-fixx-hack',
    productLabel: '1. 1 LEVAL FIXX HACK',
    gameMode: 'WinGo 30S · Periods 0564–0570',
    entryStake: '₹1,000 Base Stake',
    realProfit: '+₹18,600',
    roundsWon: '7 / 7 Consecutive Hits',
    highlightNote: 'Three direct Jackpot number matches and four Win calls recorded back-to-back.',
  },
  {
    id: 'proof-2',
    productId: '2-leval-fixx-hack',
    productLabel: '2. 2 LEVAL FIXX HACK',
    gameMode: 'WinGo 1M · Periods #0991–#1000',
    entryStake: '₹800 Base Stake',
    realProfit: '+₹14,250',
    roundsWon: '7 / 10 Hits (5 Jackpots)',
    highlightNote: 'Five Jackpot hits including three back-to-back Jackpots on #0996, #0997, and #0998.',
  },
  {
    id: 'proof-3',
    productId: '3-leval-fixx-hack',
    productLabel: '3. 3 LEVAL FIXX HACK',
    gameMode: 'WinGo 30S · Period #0570',
    entryStake: '₹500 Base Stake',
    realProfit: '+₹8,900',
    roundsWon: 'Perfect Number Hit (2 SMALL)',
    highlightNote: 'Predicted SMALL 0 & 2 matched exact live result 2 SMALL for full Jackpot payout.',
  },
];

export interface StoreReview {
  id: string;
  buyerName: string;
  city: string;
  planName: string;
  realProfitEarned: string;
  comment: string;
}

export const STORE_REVIEWS: StoreReview[] = [
  {
    id: 'rev-1',
    buyerName: 'Rohit Verma',
    city: 'Pune',
    planName: '1 LEVAL FIXX HACK',
    realProfitEarned: '+₹16,400 Real Profit',
    comment:
      'Paid via UPI QR and entered my 12-digit UTR. Unlocked immediately with ANIKET-VIP-BRO and recovered my stake on the first evening.',
  },
  {
    id: 'rev-2',
    buyerName: 'Aman Patel',
    city: 'Ahmedabad',
    planName: '2 LEVAL FIXX HACK',
    realProfitEarned: '+₹11,200 Real Profit',
    comment:
      'Cleanest panel I have used. Downloaded the HTML file directly from Order History and opened it in Chrome on mobile.',
  },
  {
    id: 'rev-3',
    buyerName: 'Saurabh Yadav',
    city: 'Lucknow',
    planName: '3 LEVAL FIXX HACK',
    realProfitEarned: '+₹7,850 Real Profit',
    comment:
      'Great starter option at ₹350. Support on t.me/probhaiisureshot helped me set up the 30-second clock sync in 2 minutes.',
  },
];

export interface StoreFaq {
  question: string;
  answer: string;
}

export const STORE_FAQS: StoreFaq[] = [
  {
    question: 'How do I receive my hack after scanning the UPI QR?',
    answer:
      'After completing payment on the official QR code, enter your payer name and genuine 12-digit numeric UTR ID. Your order is saved immediately in Order History with the key ANIKET-VIP-BRO and direct HTML download.',
  },
  {
    question: 'What happens if someone enters a fake or random UTR ID?',
    answer:
      'Our verification filter automatically rejects invalid, alphabetical, repeated, sequential, or duplicate UTR numbers. Only genuine 12-digit UPI transaction reference numbers are accepted.',
  },
  {
    question: 'Where can I re-download my purchased HTML panels later?',
    answer:
      'Tap the Orders icon in the bottom navigation bar anytime to view your full Order History, copy your ANIKET-VIP-BRO key, launch panels live, or download the HTML files and receipts.',
  },
  {
    question: 'How do I contact customer support if I need help?',
    answer:
      'You can reach verified Telegram support anytime at t.me/probhaiisureshot directly from the Store footer, Checkout screen, or Profile tab.',
  },
];
