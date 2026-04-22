'use client';
import React from 'react';
import { useToast } from '@/context/ToastContext';

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 items-center pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl shadow-black/10 animate-slide-up min-w-[240px] max-w-sm backdrop-blur-sm ${
            toast.type === 'error'
              ? 'bg-red-50 text-red-800 border border-red-100'
              : 'bg-white text-[#1d1d1f] border border-[rgba(0,0,0,0.06)]'
          }`}
          onClick={() => removeToast(toast.id)}
        >
          {toast.type === 'success' && (
            <span className="text-[#a0825a] flex-shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
          )}
          {toast.type === 'error' && (
            <span className="flex-shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </span>
          )}
          <p className="font-dm text-sm">{toast.message}</p>
        </div>
      ))}
    </div>
  );
}
