'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const el = document.createElement('textarea');
        el.value = email;
        el.setAttribute('readonly', '');
        el.style.position = 'absolute';
        el.style.left = '-9999px';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
        aria-label={copied ? 'Email copied to clipboard' : `Copy email address ${email}`}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
            <span>Copy Email</span>
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `${email} copied to clipboard.` : ''}
      </span>
    </div>
  );
}
