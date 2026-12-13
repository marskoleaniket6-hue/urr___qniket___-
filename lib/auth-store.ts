'use client';

import { VIP_ACCESS_KEY, type HackProduct } from './store-data';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  defaultPayerName?: string;
  telegramHandle?: string;
  referralCode: string;
}

export interface OrderRecord {
  id: string;
  userEmail: string;
  productId: string;
  productName: string;
  price: number;
  payerName: string;
  utrId: string;
  vipKey: string;
  htmlUrl: string;
  downloadFileName: string;
  status: 'Verified & Delivered';
  createdAt: string;
}

const USERS_KEY = 'aniket_seler_users_v1';
const SESSION_KEY = 'aniket_seler_session_v1';
const ORDERS_KEY = 'aniket_seler_orders_v1';

async function sha256(input: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(input);
    const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return `fallback_${Math.abs(hash).toString(16)}`;
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidGmailOrEmail(email: string): boolean {
  const clean = normalizeEmail(email);
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
}

/**
 * Strict UPI UTR validation to block fake, random, repeated, or sequential strings.
 */
export function validateUtrId(rawUtr: string): { valid: true; clean: string } | { valid: false; error: string } {
  const clean = rawUtr.trim().replace(/\s+/g, '');

  if (!/^\d{12}$/.test(clean)) {
    return {
      valid: false,
      error: 'Invalid UTR ID! Real UPI UTR must be exactly 12 digits (numbers only, no letters).',
    };
  }

  // Block all identical digits (000000000000, 111111111111, etc.)
  if (/^(\d)\1{11}$/.test(clean)) {
    return {
      valid: false,
      error: 'Fake UTR detected! Repeated digits like 111111111111 are not accepted.',
    };
  }

  // Block repeated 2/3/4-digit patterns (e.g., 121212121212, 123123123123)
  if (/^(\d{2,4})\1+$/.test(clean)) {
    return {
      valid: false,
      error: 'Fake UTR pattern detected! Enter the genuine 12-digit UTR from your UPI receipt.',
    };
  }

  // Block runs of 5 or more identical consecutive digits (e.g., 450000091234)
  if (/(\d)\1{4,}/.test(clean)) {
    return {
      valid: false,
      error: 'Invalid UTR! Too many identical consecutive digits detected.',
    };
  }

  // Require at least 4 distinct digits in a genuine 12-digit UTR
  if (new Set(clean.split('')).size < 4) {
    return {
      valid: false,
      error: 'Fake or random UTR rejected! Please enter your real 12-digit bank UTR number.',
    };
  }

  // Block ascending or descending sequential runs of 5+ digits (e.g. 123456, 987654)
  for (let i = 0; i <= clean.length - 5; i += 1) {
    const slice = clean.slice(i, i + 5);
    const digits = slice.split('').map(Number);
    const isAsc = digits.every((d, idx) => idx === 0 || d === (digits[idx - 1] + 1) % 10);
    const isDesc = digits.every((d, idx) => idx === 0 || d === (digits[idx - 1] + 9) % 10);
    if (isAsc || isDesc) {
      return {
        valid: false,
        error: 'Sequential test UTR rejected! Enter the real 12-digit UTR from PhonePe/GPay/Paytm.',
      };
    }
  }

  // Block unrealistic leading digit 0
  if (clean.startsWith('00')) {
    return {
      valid: false,
      error: 'Invalid UTR prefix! Genuine NPCI UPI UTR numbers do not start with 00.',
    };
  }

  return { valid: true, clean };
}

export function getActiveSessionEmail(): string | null {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(SESSION_KEY);
}

export function getActiveUser(): UserAccount | null {
  const email = getActiveSessionEmail();
  if (!email) return null;
  const users = readJson<UserAccount[]>(USERS_KEY, []);
  return users.find((u) => u.email === email) ?? null;
}

export async function registerUser(params: {
  name: string;
  email: string;
  password: string;
}): Promise<{ ok: true; user: UserAccount } | { ok: false; error: string }> {
  const cleanName = params.name.trim();
  const cleanEmail = normalizeEmail(params.email);
  const cleanPassword = params.password;

  if (cleanName.length < 2) {
    return { ok: false, error: 'Please enter your full name (minimum 2 characters).' };
  }
  if (!isValidGmailOrEmail(cleanEmail)) {
    return { ok: false, error: 'Please enter a valid Gmail address (e.g. name@gmail.com).' };
  }
  if (!cleanEmail.endsWith('@gmail.com')) {
    return { ok: false, error: 'Please register using a @gmail.com account.' };
  }
  if (cleanPassword.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters long.' };
  }

  const users = readJson<UserAccount[]>(USERS_KEY, []);
  if (users.some((u) => u.email === cleanEmail)) {
    return { ok: false, error: 'This Gmail account is already registered. Please sign in instead.' };
  }

  const passwordHash = await sha256(`aniket_seler:${cleanEmail}:${cleanPassword}`);
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  const newUser: UserAccount = {
    id: `USR-${Date.now().toString(36).toUpperCase()}`,
    name: cleanName,
    email: cleanEmail,
    passwordHash,
    createdAt: new Date().toISOString(),
    defaultPayerName: cleanName,
    referralCode: `ANIKET-${suffix}`,
  };

  writeJson(USERS_KEY, [newUser, ...users]);
  window.localStorage.setItem(SESSION_KEY, cleanEmail);
  return { ok: true, user: newUser };
}

export async function loginUser(params: {
  email: string;
  password: string;
}): Promise<{ ok: true; user: UserAccount } | { ok: false; error: string }> {
  const cleanEmail = normalizeEmail(params.email);
  if (!isValidGmailOrEmail(cleanEmail)) {
    return { ok: false, error: 'Enter a valid Gmail address.' };
  }
  if (!params.password) {
    return { ok: false, error: 'Enter your password.' };
  }

  const users = readJson<UserAccount[]>(USERS_KEY, []);
  const user = users.find((u) => u.email === cleanEmail);
  if (!user) {
    return { ok: false, error: 'No account found for this Gmail. Please register first.' };
  }

  const passwordHash = await sha256(`aniket_seler:${cleanEmail}:${params.password}`);
  if (passwordHash !== user.passwordHash) {
    return { ok: false, error: 'Incorrect password. Please try again.' };
  }

  window.localStorage.setItem(SESSION_KEY, cleanEmail);
  return { ok: true, user };
}

export function logoutUser(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(SESSION_KEY);
}

export function updateUserProfile(
  email: string,
  updates: { name?: string; defaultPayerName?: string; telegramHandle?: string }
): UserAccount | null {
  const cleanEmail = normalizeEmail(email);
  const users = readJson<UserAccount[]>(USERS_KEY, []);
  const idx = users.findIndex((u) => u.email === cleanEmail);
  if (idx === -1) return null;

  const updated: UserAccount = {
    ...users[idx],
    name: updates.name?.trim() ? updates.name.trim() : users[idx].name,
    defaultPayerName:
      updates.defaultPayerName !== undefined
        ? updates.defaultPayerName.trim()
        : users[idx].defaultPayerName,
    telegramHandle:
      updates.telegramHandle !== undefined
        ? updates.telegramHandle.trim()
        : users[idx].telegramHandle,
  };
  users[idx] = updated;
  writeJson(USERS_KEY, users);
  return updated;
}

export async function changeUserPassword(
  email: string,
  currentPassword: string,
  newPassword: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const cleanEmail = normalizeEmail(email);
  const users = readJson<UserAccount[]>(USERS_KEY, []);
  const idx = users.findIndex((u) => u.email === cleanEmail);
  if (idx === -1) return { ok: false, error: 'Account not found.' };

  const currentHash = await sha256(`aniket_seler:${cleanEmail}:${currentPassword}`);
  if (currentHash !== users[idx].passwordHash) {
    return { ok: false, error: 'Current password is incorrect.' };
  }
  if (newPassword.length < 6) {
    return { ok: false, error: 'New password must be at least 6 characters.' };
  }

  users[idx] = {
    ...users[idx],
    passwordHash: await sha256(`aniket_seler:${cleanEmail}:${newPassword}`),
  };
  writeJson(USERS_KEY, users);
  return { ok: true };
}

export function getUserOrders(email: string): OrderRecord[] {
  const cleanEmail = normalizeEmail(email);
  const orders = readJson<OrderRecord[]>(ORDERS_KEY, []);
  return orders.filter((o) => o.userEmail === cleanEmail);
}

export function createOrder(params: {
  userEmail: string;
  product: HackProduct;
  payerName: string;
  utrId: string;
}): { ok: true; order: OrderRecord } | { ok: false; error: string } {
  const cleanEmail = normalizeEmail(params.userEmail);
  const cleanName = params.payerName.trim();

  if (cleanName.length < 2) {
    return { ok: false, error: 'Enter the full payer name used for UPI payment.' };
  }

  const utrValidation = validateUtrId(params.utrId);
  if (!utrValidation.valid) {
    return { ok: false, error: utrValidation.error };
  }
  const cleanUtr = utrValidation.clean;

  const allOrders = readJson<OrderRecord[]>(ORDERS_KEY, []);
  if (allOrders.some((o) => o.utrId === cleanUtr)) {
    return {
      ok: false,
      error: 'Duplicate UTR ID! This UTR has already been redeemed on another order.',
    };
  }

  const order: OrderRecord = {
    id: `ORD-${Date.now().toString().slice(-6)}`,
    userEmail: cleanEmail,
    productId: params.product.id,
    productName: params.product.name,
    price: params.product.price,
    payerName: cleanName,
    utrId: cleanUtr,
    vipKey: VIP_ACCESS_KEY,
    htmlUrl: params.product.htmlUrl,
    downloadFileName: params.product.downloadFileName,
    status: 'Verified & Delivered',
    createdAt: new Date().toISOString(),
  };

  writeJson(ORDERS_KEY, [order, ...allOrders]);
  return { ok: true, order };
}
