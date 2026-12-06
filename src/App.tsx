import { Bell, HelpCircle, Sparkles } from 'lucide-react';
import { TopLayerToastViewport, useTopLayerToasts } from './components/TopLayerToastStack';

export function App() {
  const { toasts, pushToast, dismiss } = useTopLayerToasts(5000);

  return (
    <main
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 24,
        padding: 24,
        background: 'radial-gradient(circle at 50% 0%, #111c36 0%, #050811 70%)',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: 560 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#38bdf8', fontSize: 13, fontWeight: 700 }}>
          <Sparkles size={15} />
          <span>ZERO-PORTAL TOP-LAYER UI</span>
        </div>
        <h1 style={{ margin: '8px 0', fontSize: 32 }}>css-popover-toast-stack</h1>
        <p style={{ margin: 0, color: '#94a3b8', fontSize: 15 }}>
          Stacked <code>popover="manual"</code> notifications + CSS Anchor Positioning (<code>position-area</code>) with zero external toast libraries.
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
        <button
          onClick={() =>
            pushToast('Meta CAPI Dispatched', 'Purchase event_id ord_9182 matched with EMQ 9.4/10.', 'success')
          }
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 16px',
            borderRadius: 10,
            border: 'none',
            background: '#34d399',
            color: '#020617',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          <Bell size={15} /> Trigger Success Toast
        </button>

        <button
          onClick={() =>
            pushToast('Creative Fatigue Warning', 'UGC_Hook_V1 hit 3.6x frequency and -26% CTR.', 'warning')
          }
          style={{
            padding: '10px 16px',
            borderRadius: 10,
            border: '1px solid #f59e0b',
            background: 'rgba(245, 158, 11, 0.14)',
            color: '#fbbf24',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Trigger Warning Toast
        </button>

        <button
          popoverTarget="anchor-info-box"
          className="anchor-trigger"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '10px 16px',
            borderRadius: 10,
            border: '1px solid #334155',
            background: '#0f172a',
            color: '#e2e8f0',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <HelpCircle size={15} color="#38bdf8" /> Anchor Info Popover
        </button>

        <div id="anchor-info-box" popover="auto" className="anchored-popover">
          Positioned declaratively in pure CSS via <code>position-anchor</code> + <code>position-area: top center</code> with automatic <code>flip-block</code> fallback.
        </div>
      </div>

      <TopLayerToastViewport toasts={toasts} onDismiss={dismiss} />
    </main>
  );
}
