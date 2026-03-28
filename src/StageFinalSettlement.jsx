import { motion } from 'framer-motion';
import { CheckCircle, Cpu, ExternalLink, Zap } from 'lucide-react';
import { DEMO_SETTLEMENT } from './demoData';

function AnimatedStat({ label, value, color, delay = 0, suffix = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' }}
      className="rounded-xl border p-4 flex flex-col gap-1"
      style={{ borderColor: `${color}30`, background: `${color}06` }}
    >
      <div className="text-[10px] uppercase tracking-widest" style={{ color: '#4a5280' }}>{label}</div>
      <div className="text-2xl font-extrabold mono leading-tight" style={{ color }}>
        {value}
        {suffix && <span className="text-sm font-semibold ml-1" style={{ color: `${color}80` }}>{suffix}</span>}
      </div>
    </motion.div>
  );
}

export default function StageFinalSettlement({ settlement, isEureka }) {
  const s = settlement || DEMO_SETTLEMENT;
  const gasPercent = ((s.gasUsed / s.gasLimit) * 100).toFixed(1);
  const eurekaMode = isEureka !== undefined ? isEureka : s.isEurekaBlock;

  return (
    <div className="space-y-5">
      {/* Status banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-3 rounded-xl border px-4 py-3"
        style={{
          borderColor: eurekaMode ? 'rgba(0,255,204,0.3)' : 'rgba(138,43,226,0.3)',
          background:  eurekaMode ? 'rgba(0,255,204,0.06)' : 'rgba(138,43,226,0.06)',
        }}
      >
        <CheckCircle size={18} style={{ color: eurekaMode ? '#00ffcc' : '#8a2be2' }} />
        <div>
          <div className="font-bold text-sm" style={{ color: eurekaMode ? '#00ffcc' : '#c084fc' }}>
            Block #{s.blockNumber.toLocaleString()} — {eurekaMode ? 'Eureka Builder' : 'Standard Builder'}
          </div>
          <div className="text-xs" style={{ color: '#4a5280' }}>
            Inclusion time: <span className="mono" style={{ color: '#c8d0e8' }}>{s.inclusionTime}</span>
            {eurekaMode && <span style={{ color: '#00ffcc' }}> — Programmable Block ⚡</span>}
          </div>
        </div>
      </motion.div>

      {/* Primary stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <AnimatedStat label="Total Gas Used"      value={`${(s.gasUsed / 1_000_000).toFixed(2)}M`} color="#fb923c" delay={0.05} />
        <AnimatedStat label="MEV Reward"          value={`+${s.mevReward}`}                         color="#00ffcc" delay={0.1}  suffix="ETH" />
        <AnimatedStat label="Flashloan Utilized"  value={s.flashloanCredit}                          color="#8a2be2" delay={0.15} suffix="ETH" />
        <AnimatedStat label="Validator Reward"    value={s.validatorReward}                          color="#60a5fa" delay={0.2}  suffix="ETH" />
        <AnimatedStat label="Builder Profit"      value={`+${s.builderProfit}`}                      color="#a78bfa" delay={0.25} suffix="ETH" />
        <AnimatedStat label="Transactions"        value={s.txCount}                                  color="#34d399" delay={0.3}  />
      </div>

      {/* Gas utilization bar */}
      <div className="rounded-xl border p-4 space-y-2" style={{ borderColor: '#1e2150', background: '#0e0f26' }}>
        <div className="flex items-center justify-between text-xs">
          <span style={{ color: '#4a5280' }}>Block Gas Utilization</span>
          <span className="mono font-bold" style={{ color: '#fb923c' }}>{gasPercent}%</span>
        </div>
        <div className="h-3 rounded-full overflow-hidden" style={{ background: '#1e2150' }}>
          <motion.div
            className="h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${gasPercent}%` }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
            style={{ background: 'linear-gradient(90deg, #8a2be2, #00ffcc)' }}
          />
        </div>
        <div className="flex justify-between text-[10px] mono" style={{ color: '#4a5280' }}>
          <span>0</span>
          <span>{(s.gasLimit / 1_000_000).toFixed(0)}M limit</span>
        </div>
      </div>

      {/* Comparison callout (only for Eureka mode) */}
      {eurekaMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl border px-4 py-3 flex items-start gap-3"
          style={{ borderColor: 'rgba(138,43,226,0.3)', background: 'rgba(138,43,226,0.06)' }}
        >
          <Zap size={16} style={{ color: '#8a2be2', marginTop: 2, flexShrink: 0 }} />
          <p className="text-xs leading-relaxed" style={{ color: '#94a3b8' }}>
            The <span style={{ color: '#00ffcc' }}>Eureka Advantage</span>: flashloan credit of{' '}
            <span className="mono font-bold" style={{ color: '#a78bfa' }}>{s.flashloanCredit} ETH</span>{' '}
            enabled intra-block loans that would be impossible with a standard builder,
            delivering <span style={{ color: '#00ffcc' }}>+{s.mevReward} ETH</span> in additional MEV extraction.
          </p>
        </motion.div>
      )}

      {/* CTA */}
      <div className="flex flex-wrap gap-3">
        <motion.a
          href="https://docs.eurekabuilder.xyz"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm"
          style={{
            background: 'linear-gradient(135deg, #8a2be2, #6a1dba)',
            color: '#fff',
            boxShadow: '0 4px 20px rgba(138,43,226,0.4)',
          }}
        >
          <Cpu size={14} />
          Submit Bundle to Eureka
          <ExternalLink size={12} />
        </motion.a>
        <motion.a
          href="https://rpc.eurekabuilder.xyz"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.03 }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm border"
          style={{ borderColor: 'rgba(0,255,204,0.4)', color: '#00ffcc', background: 'rgba(0,255,204,0.06)' }}
        >
          <Zap size={14} />
          rpc.eurekabuilder.xyz
        </motion.a>
      </div>
    </div>
  );
}
