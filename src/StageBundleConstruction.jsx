import { motion } from 'framer-motion';
import { Layers, TrendingUp, Zap } from 'lucide-react';
import { DEMO_BUNDLES } from './demoData';

const PRIORITY_COLOR = { HIGH: '#00ffcc', MEDIUM: '#fb923c', LOW: '#8a2be2' };

export default function StageBundleConstruction({ bundles }) {
  const items = bundles || DEMO_BUNDLES;
  const totalGas        = items.reduce((s, b) => s + b.gas,            0);
  const totalProfit     = items.reduce((s, b) => s + parseFloat(b.profit), 0);
  const totalFlashloan  = items.filter(b => b.credit !== '0 ETH').length;

  return (
    <div className="space-y-5">
      <p className="text-sm" style={{ color: '#94a3b8' }}>
        Bundles are assembled into the{' '}
        <span style={{ color: '#8a2be2' }} className="font-semibold">Programmable Block</span>{' '}
        and ordered to maximize builder profit. High-priority bundles with flashloan credit snap to the top.
      </p>

      {/* Block frame */}
      <div className="rounded-xl border overflow-hidden" style={{ borderColor: '#1e2150', background: '#0a0b1e' }}>
        {/* Header */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b" style={{ borderColor: '#1e2150', background: '#0e0f26' }}>
          <Layers size={13} style={{ color: '#8a2be2' }} />
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#4a5280' }}>Bundle Assembly Queue</span>
          <span className="ml-auto text-xs mono" style={{ color: '#4a5280' }}>{items.length} bundles</span>
        </div>

        {/* Column headings */}
        <div className="grid grid-cols-12 px-4 py-1.5 text-[10px] uppercase tracking-widest border-b"
          style={{ borderColor: '#1e2150', color: '#4a5280', background: '#0c0d23' }}>
          <span className="col-span-1">#</span>
          <span className="col-span-3">Bundle</span>
          <span className="col-span-2">Txs</span>
          <span className="col-span-2 text-right">Gas</span>
          <span className="col-span-2 text-right">Profit</span>
          <span className="col-span-2 text-right">Flashloan</span>
        </div>

        {/* Bundle rows — snap-in with stagger */}
        <div className="divide-y" style={{ borderColor: '#1e2150' }}>
          {items.map((bundle, i) => {
            const pColor = PRIORITY_COLOR[bundle.priority] || '#4a5280';
            return (
              <motion.div
                key={bundle.id}
                layout
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.12, type: 'spring', stiffness: 260, damping: 22 }}
                className="grid grid-cols-12 px-4 py-3 text-xs items-center"
                style={{ borderTop: i > 0 ? '1px solid #1e2150' : 'none' }}
              >
                {/* Position */}
                <div className="col-span-1">
                  <span
                    className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-black"
                    style={{ background: `${pColor}20`, color: pColor }}
                  >
                    {i + 1}
                  </span>
                </div>

                {/* Label + priority badge */}
                <div className="col-span-3 flex flex-col gap-0.5">
                  <span className="font-semibold" style={{ color: '#c8d0e8' }}>{bundle.label}</span>
                  <span
                    className="text-[9px] font-bold uppercase tracking-widest"
                    style={{ color: pColor }}
                  >
                    {bundle.priority}
                  </span>
                </div>

                {/* Tx count bar */}
                <div className="col-span-2 flex items-center gap-1.5">
                  <div className="flex gap-0.5">
                    {Array.from({ length: Math.min(bundle.txCount, 7) }).map((_, j) => (
                      <motion.div
                        key={j}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: i * 0.12 + j * 0.04 }}
                        className="w-1.5 rounded-sm"
                        style={{ height: 14, background: bundle.color, opacity: 0.7, transformOrigin: 'bottom' }}
                      />
                    ))}
                  </div>
                  <span className="mono text-[10px]" style={{ color: '#4a5280' }}>{bundle.txCount}</span>
                </div>

                {/* Gas */}
                <div className="col-span-2 text-right mono" style={{ color: '#fb923c' }}>
                  {(bundle.gas / 1000).toFixed(0)}k
                </div>

                {/* Profit */}
                <div className="col-span-2 text-right mono font-bold" style={{ color: '#00ffcc' }}>
                  +{bundle.profit}
                </div>

                {/* Flashloan */}
                <div className="col-span-2 text-right">
                  {bundle.credit !== '0 ETH' ? (
                    <span className="text-[10px] font-semibold flex items-center justify-end gap-0.5">
                      <Zap size={9} style={{ color: '#8a2be2' }} />
                      <span style={{ color: '#a78bfa' }}>{bundle.credit}</span>
                    </span>
                  ) : (
                    <span className="text-[10px]" style={{ color: '#4a5280' }}>—</span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Summary footer */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Gas',       value: `${(totalGas / 1_000_000).toFixed(2)}M`, color: '#fb923c' },
          { label: 'Builder Profit',  value: `+${totalProfit.toFixed(3)} ETH`,        color: '#00ffcc' },
          { label: 'Flashloan Bundles', value: `${totalFlashloan} / ${items.length}`, color: '#8a2be2' },
        ].map(s => (
          <div key={s.label} className="rounded-xl border p-3" style={{ borderColor: '#1e2150', background: '#0e0f26' }}>
            <div className="text-[10px] uppercase tracking-widest mb-1" style={{ color: '#4a5280' }}>{s.label}</div>
            <div className="text-lg font-extrabold mono" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
