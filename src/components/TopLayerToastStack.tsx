import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';

export type ToastTone = 'success' | 'info' | 'warning';

export interface ToastItem {
  id: string;
  title: string;
  message: string;
  tone: ToastTone;
}

export function useTopLayerToasts(autoDismissMs = 4500) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, message: string, tone: ToastTone = 'info') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [{ id, title, message, tone }, ...prev].slice(0, 5));
      window.setTimeout(() => dismiss(id), autoDismissMs);
    },
    [autoDismissMs, dismiss]
  );

  return { toasts, pushToast, dismiss };
}

function ToastCard({
  toast,
  index,
  onDismiss,
}: {
  toast: ToastItem;
  index: number;
  onDismiss: (id: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.matches(':popover-open')) return;
    el.showPopover();
    return () => {
      if (el.matches(':popover-open')) el.hidePopover();
    };
  }, []);

  const icon =
    toast.tone === 'success' ? (
      <CheckCircle2 size={18} color="#34d399" />
    ) : toast.tone === 'warning' ? (
      <AlertTriangle size={18} color="#f59e0b" />
    ) : (
      <Info size={18} color="#38bdf8" />
    );

  return (
    <div
      ref={ref}
      popover="manual"
      role="status"
      className="toast-popover"
      style={{ '--toast-index': index } as CSSProperties}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        <div style={{ marginTop: 2 }}>{icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700 }}>{toast.title}</div>
          <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{toast.message}</div>
        </div>
        <button
          onClick={() => onDismiss(toast.id)}
          aria-label="Close notification"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#64748b',
            cursor: 'pointer',
            padding: 2,
          }}
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}

export function TopLayerToastViewport({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  return (
    <>
      {toasts.map((toast, idx) => (
        <ToastCard key={toast.id} toast={toast} index={idx} onDismiss={onDismiss} />
      ))}
    </>
  );
}
