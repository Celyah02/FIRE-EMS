'use client';

/**
 * Lightweight toast notification system.
 *
 * Usage:
 *   const toast = useToast();
 *   toast.success('Extinguisher created');
 *   toast.error('Could not delete user');
 *   toast.info('Export started…');
 *
 * Mount <ToastProvider> once near the root so any client component can call useToast().
 */
import { createContext, useContext, useState, useCallback, useRef, useMemo } from 'react';

const ToastContext = createContext(null);

const KIND_STYLES = {
  success: 'border-green-200 bg-green-50 text-green-800',
  error: 'border-red-200 bg-red-50 text-red-800',
  info: 'border-blue-200 bg-blue-50 text-blue-800',
};
const KIND_ICON = { success: '✓', error: '✕', info: 'ℹ' };

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback((message, kind = 'info', duration = 4000) => {
    if (!message) return;
    const id = ++idRef.current;
    setToasts((list) => [...list, { id, message, kind }]);
    if (duration > 0) setTimeout(() => dismiss(id), duration);
    return id;
  }, [dismiss]);

  const api = useMemo(() => ({
    notify,
    success: (m, d) => notify(m, 'success', d),
    error: (m, d) => notify(m, 'error', d ?? 6000),
    info: (m, d) => notify(m, 'info', d),
  }), [notify]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="fixed right-4 top-4 z-[100] flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="alert"
            className={`flex items-start gap-2 rounded-md border px-3 py-2 text-sm shadow-md ${KIND_STYLES[t.kind] || KIND_STYLES.info}`}
          >
            <span className="mt-0.5 font-bold">{KIND_ICON[t.kind] || KIND_ICON.info}</span>
            <span className="flex-1 break-words">{t.message}</span>
            <button
              onClick={() => dismiss(t.id)}
              className="ml-1 text-current opacity-60 hover:opacity-100"
              aria-label="Dismiss"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
