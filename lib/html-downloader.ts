'use client';

import { VIP_ACCESS_KEY, type HackProduct } from './store-data';

const WELCOME_BANNER_SNIPPET = `
<div id="aniket-welcome-banner" style="position:fixed;top:0;left:0;right:0;z-index:2147483647;background:#ffffff;color:#0f172a;border-bottom:2px solid #059669;padding:10px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-family:system-ui,-apple-system,sans-serif;box-shadow:0 6px 20px rgba(15,23,42,0.14);">
  <div style="display:flex;flex-direction:column;gap:2px;">
    <strong style="font-size:13px;letter-spacing:0.6px;color:#059669;">WELCOME TO HACK STORE</strong>
    <span style="font-size:11px;color:#475569;">ANIKET-SELER Verified Edition · VIP Unlock Key: <strong style="color:#0f172a;font-family:monospace;">${VIP_ACCESS_KEY}</strong></span>
  </div>
  <button onclick="document.getElementById('aniket-welcome-banner').remove()" style="background:#0f172a;color:#ffffff;border:none;border-radius:8px;padding:6px 12px;font-size:11px;font-weight:700;cursor:pointer;">CLOSE</button>
</div>
`;

export async function downloadHackWithWelcome(product: HackProduct): Promise<void> {
  try {
    const res = await fetch(product.htmlUrl);
    const rawHtml = await res.text();

    let finalHtml = rawHtml;
    if (/<body[^>]*>/i.test(rawHtml)) {
      finalHtml = rawHtml.replace(/<body([^>]*)>/i, `<body$1>${WELCOME_BANNER_SNIPPET}`);
    } else {
      finalHtml = `${WELCOME_BANNER_SNIPPET}${rawHtml}`;
    }

    const blob = new Blob([finalHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = product.downloadFileName;
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      link.remove();
      URL.revokeObjectURL(url);
    }, 150);
  } catch {
    // Fallback direct download if fetch fails
    const link = document.createElement('a');
    link.href = product.htmlUrl;
    link.download = product.downloadFileName;
    document.body.appendChild(link);
    link.click();
    setTimeout(() => link.remove(), 150);
  }
}
