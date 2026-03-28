import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Fuel, ArrowRight } from 'lucide-react';

const ASSET_COLORS = {
  ETH:  '#627eea',
  USDC: '#2775ca',
  USDT: '#26a17b',
  WETH: '#627eea',
  DAI:  '#f5ac37',
  WBTC: '#f7931a',
};

export default function StageMempoolIngress({ txs, blockMeta, isLoading }) {
  const hasTxs = txs && txs.length > 0;

  return (
    <div className="space-y-5">
      <p className="text-sm" style={{ color: '#94a3b8' }}>
        Real-time pending transactions flowing into the{' '}
        <span style={{ color: '#00ffcc' }} className="font-semibold">Eureka Builder mempool</span>{' '}
        from the Ethereum network. The builder ingests and scores each transaction for MEV opportunities.
      </p>

      {/* Block meta bar */}
      {blockMeta && (
        <div className="flex flex-wrap gap-3">
          {[
            { label: 'Block', value: `#${blockMeta.number.toLocaleString()}`, color: '#00ffcc' },
            { label: 'Txs',   value: blockMeta.txCount,                       color: '#c084fc' },
            { label: 'Base Fee', value: `${blockMeta.baseFee} gwei`,          color: '#fb923c' },
            { label: 'Gas Used', value: `${((blockMeta.gasUsed / blockMeta.gasLimit) * 100).toFixed(1)}%`, color: '#34d399' },
          ].map(m => (
            <div key={m.label}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border text-xs"
              style={{ borderColor: '#1e2150', background: '#0e0f26' }}>
              <span style={{ color: '#4a5280' }}>{m.label}</span>
              <span className="font-bold mono" style={{ color: m.color }}>{m.value}</span>
            </div>
          ))}
        </div>
      )}

      {/* Tx stream */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{ borderColor: '#1e2150', background: '#0a0b1e' }}
      >
        {/* Header */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b" style={{ borderColor: '#1e2150', background: '#0e0f26' }}>
          <Activity size={13} style={{ color: '#00ffcc' }} />
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#4a5280' }}>
            Pending Tx Stream
          </span>
          {isLoading && (
            <span className="ml-auto text-xs" style={{ color: '#00ffcc' }}>
              Fetching…
            </span>
          )}
          {!isLoading && hasTxs && (
            <span className="ml-auto text-xs mono" style={{ color: '#4a5280' }}>
              {txs.length} txs
            </span>
          )}
        </div>

        {/* Grid header */}
        <div className="grid grid-cols-12 px-4 py-1.5 text-[10px] uppercase tracking-widest border-b"
          style={{ borderColor: '#1e2150', color: '#4a5280', background: '#0c0d23' }}>
          <span className="col-span-4">Tx Hash</span>
          <span className="col-span-3">From → To</span>
          <span className="col-span-2 text-right">Gas</span>
          <span className="col-span-3 text-right">Value</span>
        </div>

        {/* Rows */}
        <div className="divide-y" style={{ divideColor: '#1e2150', maxHeight: 320, overflowY: 'auto' }}>
          {!hasTxs && !isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 gap-3">
              <span className="text-3xl">⛽</span>
              <span className="text-sm" style={{ color: '#4a5280' }}>Click "Fetch Latest Block" to load live transactions</span>
            </div>
          ) : (
            <AnimatePresence initial={false}>
              {(txs || []).map((tx, i) => (
                <motion.div
                  key={tx.hash}
                  initial={{ opacity: 0, x: -20, background: 'rgba(0,255,204,0.08)' }}
                  animate={{ opacity: 1, x: 0, background: 'transparent' }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.3 }}
                  className="grid grid-cols-12 px-4 py-2.5 text-xs items-center hover:bg-white/[0.02] transition-colors"
                  style={{ borderTop: '1px solid #1e2150' }}
                >
                  {/* Hash */}
                  <div className="col-span-4 flex items-center gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: ASSET_COLORS[tx.asset] || '#627eea' }}
                    />
                    <span className="mono" style={{ color: '#00ffcc' }}>{tx.short}</span>
                  </div>
                  {/* From → To */}
                  <div className="col-span-3 flex items-center gap-1 mono text-[10px]" style={{ color: '#4a5280' }}>
                    <span>{tx.from}</span>
                    <ArrowRight size={8} />
                    <span>{tx.to}</span>
                  </div>
                  {/* Gas */}
                  <div className="col-span-2 text-right mono" style={{ color: '#fb923c' }}>
                    {tx.gas} <span style={{ color: '#4a5280' }}>gwei</span>
                  </div>
                  {/* Value + Asset */}
                  <div className="col-span-3 text-right flex items-center justify-end gap-1.5">
                    <span
                      className="px-1.5 py-0.5 rounded text-[10px] font-bold"
                      style={{
                        background: `${ASSET_COLORS[tx.asset] || '#627eea'}20`,
                        color: ASSET_COLORS[tx.asset] || '#627eea',
                      }}
                    >
                      {tx.asset}
                    </span>
                    <span className="mono font-semibold" style={{ color: '#c8d0e8' }}>{tx.value}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
