import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Search, TrendingUp, Zap } from 'lucide-react';
import { DEMO_MEV } from './demoData';

const TYPE_STYLE = {
  Arbitrage: { color: '#00ffcc', glow: 'rgba(0,255,204,0.35)', label: 'ARB' },
  Sandwich:  { color: '#ff6b35', glow: 'rgba(255,107,53,0.35)', label: 'SW'  },
};

export default function StageIntraBlockSearch({ mev }) {
  const [selected, setSelected] = useState(null);
  const opps = mev?.opportunities || DEMO_MEV.opportunities;

  return (
    <div className="space-y-5">
      <p className="text-sm" style={{ color: '#94a3b8' }}>
        The <span style={{ color: '#8a2be2' }} className="font-semibold">Eureka MEV Engine</span> scans
        the transaction pool for intra-block loan opportunities, arbitrage paths, and sandwich vectors.
        Click an opportunity to explore it.
      </p>

      {/* Opportunity cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {opps.map((opp, i) => {
          const style = TYPE_STYLE[opp.type] || TYPE_STYLE.Arbitrage;
          const isSelected = selected === opp.id;
          return (
            <motion.button
              key={opp.id}
              onClick={() => setSelected(isSelected ? null : opp.id)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="text-left rounded-xl border p-4 transition-all duration-200"
              style={{
                background: isSelected ? `${style.color}10` : '#0e0f26',
                borderColor: isSelected ? style.color : '#1e2150',
                boxShadow: isSelected ? `0 0 20px ${style.glow}` : 'none',
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded"
                  style={{ background: `${style.color}20`, color: style.color }}
                >
                  {style.label} · {opp.type.toUpperCase()}
                </span>
                <span className="text-[10px] mono" style={{ color: '#4a5280' }}>
                  {opp.confidence}% conf.
                </span>
              </div>
              <div className="text-xl font-extrabold mono mb-1" style={{ color: style.color }}>
                +{opp.profit}
              </div>
              <div className="text-[10px] uppercase tracking-widest" style={{ color: '#4a5280' }}>
                Est. profit
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Expanded path view */}
      <AnimatePresence>
        {selected && (() => {
          const opp = opps.find(o => o.id === selected);
          if (!opp) return null;
          const style = TYPE_STYLE[opp.type] || TYPE_STYLE.Arbitrage;
          return (
            <motion.div
              key={selected}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="rounded-xl border overflow-hidden"
              style={{ borderColor: style.color + '40', background: '#0e0f26' }}
            >
              <div className="px-4 py-3 border-b flex items-center gap-2"
                style={{ borderColor: style.color + '20', background: style.color + '08' }}>
                <Search size={13} style={{ color: style.color }} />
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: style.color }}>
                  {opp.type} Path Detected
                </span>
                <span className="ml-auto text-xs mono font-bold" style={{ color: style.color }}>
                  +{opp.profit}
                </span>
              </div>

              {/* Flow diagram */}
              <div className="flex items-center justify-center gap-2 px-6 py-6 flex-wrap">
                {opp.path.map((node, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: idx * 0.12, type: 'spring', stiffness: 300 }}
                      className="px-3 py-2 rounded-lg border text-sm font-semibold mono text-center"
                      style={{
                        background: `${style.color}15`,
                        borderColor: `${style.color}50`,
                        color: style.color,
                        boxShadow: `0 0 12px ${style.glow}`,
                      }}
                    >
                      {node}
                    </motion.div>
                    {idx < opp.path.length - 1 && (
                      <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={{ delay: idx * 0.12 + 0.08 }}
                      >
                        <svg width="28" height="12" viewBox="0 0 28 12">
                          <defs>
                            <linearGradient id={`grad-${idx}`} x1="0" x2="1" y1="0" y2="0">
                              <stop offset="0%" stopColor={style.color} stopOpacity="0.4"/>
                              <stop offset="100%" stopColor={style.color} stopOpacity="1"/>
                            </linearGradient>
                          </defs>
                          <path d="M0 6 L22 6" stroke={`url(#grad-${idx})`} strokeWidth="2"/>
                          <path d="M18 2 L26 6 L18 10" fill="none" stroke={style.color} strokeWidth="2"/>
                        </svg>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>

              <div className="px-4 pb-4 text-xs flex items-center gap-2" style={{ color: '#4a5280' }}>
                <Zap size={11} style={{ color: style.color }} />
                Eureka intra-block loan enables this opportunity with zero upfront capital
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Summary bar */}
      <div className="flex items-center gap-4 rounded-xl border px-4 py-3 text-xs"
        style={{ borderColor: '#1e2150', background: '#0e0f26' }}>
        <TrendingUp size={13} style={{ color: '#00ffcc' }} />
        <span style={{ color: '#4a5280' }}>Total MEV identified:</span>
        <span className="font-bold mono" style={{ color: '#00ffcc' }}>
          +{opps.reduce((s, o) => s + parseFloat(o.profit), 0).toFixed(3)} ETH
        </span>
        <span className="ml-auto" style={{ color: '#4a5280' }}>
          {opps.length} opportunities · {opps.filter(o => o.type === 'Arbitrage').length} arb · {opps.filter(o => o.type === 'Sandwich').length} sandwich
        </span>
      </div>
    </div>
  );
}
