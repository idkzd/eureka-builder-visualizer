import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Search, Layers, CheckCircle, RefreshCw, Zap, Link, Cpu, ChevronRight, ChevronLeft } from 'lucide-react';

import Starfield from './Starfield';
import WalletButton from './WalletButton';
import RPCSwitcher from './RPCSwitcher';
import StageMempoolIngress    from './StageMempoolIngress';
import StageIntraBlockSearch  from './StageIntraBlockSearch';
import StageBundleConstruction from './StageBundleConstruction';
import StageFinalSettlement   from './StageFinalSettlement';

import { fetchLatestBlock, EUREKA_RPC } from './blockchain';
import { DEMO_TXS, DEMO_BLOCK, DEMO_MEV, DEMO_BUNDLES, DEMO_SETTLEMENT } from './demoData';

// ── Stage config ─────────────────────────────────────────────────────────────
const STAGES = [
  { id:0, key:'mempool',    label:'Mempool Ingress',   short:'Mempool',   icon:Activity,    color:'#00ffcc', desc:'Live tx stream'         },
  { id:1, key:'mev',        label:'Intra-Block Search', short:'MEV Engine', icon:Search,     color:'#8a2be2', desc:'MEV opportunity scanner' },
  { id:2, key:'bundle',     label:'Bundle Construction',short:'Bundles',   icon:Layers,      color:'#fb923c', desc:'Programmable block'      },
  { id:3, key:'settlement', label:'Final Settlement',   short:'Settlement', icon:CheckCircle, color:'#60a5fa', desc:'Block inclusion stats'   },
];

export default function App() {
  const [stage,       setStage]       = useState(0);
  const [activeRpc,   setActiveRpc]   = useState(EUREKA_RPC);
  const [isLoading,   setIsLoading]   = useState(false);
  const [error,       setError]       = useState(null);

  // Block data state
  const [txs,        setTxs]        = useState(DEMO_TXS);
  const [blockMeta,  setBlockMeta]  = useState(DEMO_BLOCK);
  const [settlement, setSettlement] = useState(DEMO_SETTLEMENT);

  const isEureka   = activeRpc === EUREKA_RPC;
  const currentS   = STAGES[stage];
  const canGoNext  = stage < STAGES.length - 1;
  const canGoPrev  = stage > 0;

  // ── Fetch latest block ───────────────────────────────────────────────────
  const handleFetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const block = await fetchLatestBlock(activeRpc);
      setTxs(block.txs);
      setBlockMeta(block);
      // Derive settlement stats from real block
      setSettlement(prev => ({
        ...prev,
        blockNumber: block.number,
        gasUsed:     block.gasUsed,
        gasLimit:    block.gasLimit,
        baseFee:     block.baseFee,
        txCount:     block.txCount,
        isEurekaBlock: isEureka,
        // MEV reward scales with base fee as a heuristic
        mevReward:   (parseFloat(block.baseFee) * 0.025).toFixed(3),
      }));
      setStage(0);
    } catch (e) {
      setError(`RPC error: ${e.message || 'Request failed'}. Showing demo data.`);
    } finally {
      setIsLoading(false);
    }
  }, [activeRpc, isEureka]);

  // ── Stage component map ──────────────────────────────────────────────────
  const stageProps = [
    { txs, blockMeta, isLoading },
    { mev: DEMO_MEV },
    { bundles: DEMO_BUNDLES },
    { settlement, isEureka },
  ];
  const StageComponents = [StageMempoolIngress, StageIntraBlockSearch, StageBundleConstruction, StageFinalSettlement];
  const ActiveStage = StageComponents[stage];

  return (
    <div className="min-h-screen relative" style={{ background: '#0a0b1e' }}>
      {/* Animated background */}
      <Starfield />

      {/* Everything above starfield */}
      <div className="relative z-10">

        {/* ── Header ────────────────────────────────────────────────────── */}
        <header
          className="sticky top-0 z-30 border-b"
          style={{ background: 'rgba(10,11,30,0.85)', backdropFilter: 'blur(14px)', borderColor: '#1e2150' }}
        >
          <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 h-14">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(138,43,226,0.2)', border: '1px solid rgba(138,43,226,0.5)' }}
              >
                <Zap size={14} style={{ color: '#00ffcc' }} />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest font-medium" style={{ color: '#4a5280' }}>Eureka Builder</div>
                <div className="text-sm font-bold leading-tight" style={{ color: '#c8d0e8' }}>MEV Dashboard</div>
              </div>
            </div>

            {/* Right controls */}
            <div className="flex items-center gap-2 sm:gap-3">
              <RPCSwitcher activeRpc={activeRpc} onSwitch={setActiveRpc} />
              <WalletButton />
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">

          {/* ── Hero + fetch button ───────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: '#c8d0e8' }}>
                Transaction{' '}
                <span style={{
                  background: 'linear-gradient(90deg, #8a2be2, #00ffcc)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>Pipeline Visualizer</span>
              </h1>
              <p className="text-sm mt-1" style={{ color: '#4a5280' }}>
                {isEureka
                  ? '⚡ Connected to Eureka Builder RPC — Programmable Block mode'
                  : '🌐 Standard Ethereum RPC — No intra-block advantage'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {error && (
                <span className="text-xs px-2 py-1 rounded border" style={{ borderColor: '#ef4444', color: '#f87171', background: 'rgba(239,68,68,0.08)' }}>
                  {error}
                </span>
              )}
              <motion.button
                onClick={handleFetch}
                disabled={isLoading}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm disabled:opacity-60"
                style={{
                  background: isEureka
                    ? 'linear-gradient(135deg, #8a2be2, #6a1dba)'
                    : 'linear-gradient(135deg, #334155, #1e293b)',
                  color: isEureka ? '#fff' : '#94a3b8',
                  boxShadow: isEureka ? '0 4px 20px rgba(138,43,226,0.4)' : 'none',
                }}
              >
                <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
                {isLoading ? 'Fetching…' : 'Fetch Latest Block'}
              </motion.button>
            </div>
          </motion.div>

          {/* ── Stepper ──────────────────────────────────────────────── */}
          <div>
            {/* Step indicators */}
            <div className="relative flex items-start justify-between mb-6">
              {/* Track */}
              <div className="absolute top-4 left-0 right-0 h-px" style={{ background: '#1e2150', margin: '0 40px' }} />
              <motion.div
                className="absolute top-4 left-0 h-px"
                style={{ margin: '0 40px', background: 'linear-gradient(90deg, #8a2be2, #00ffcc)' }}
                animate={{ width: `calc(${(stage / (STAGES.length - 1)) * 100}% - 0px)` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />

              {STAGES.map((s, i) => {
                const Icon    = s.icon;
                const isActive = i === stage;
                const isDone   = i < stage;
                return (
                  <button
                    key={s.id}
                    onClick={() => setStage(i)}
                    className="relative z-10 flex flex-col items-center gap-2 cursor-pointer"
                    style={{ width: '25%' }}
                  >
                    <motion.div
                      className="w-8 h-8 rounded-full flex items-center justify-center border-2"
                      animate={{
                        borderColor: isActive || isDone ? s.color : '#1e2150',
                        background:  isActive ? `${s.color}22` : isDone ? `${s.color}15` : '#0e0f26',
                        scale:       isActive ? 1.15 : 1,
                        boxShadow:   isActive ? `0 0 14px ${s.color}60` : 'none',
                      }}
                    >
                      <Icon size={14} style={{ color: isActive || isDone ? s.color : '#1e2150' }} />
                    </motion.div>
                    <div className="text-center">
                      <div className="hidden sm:block text-xs font-semibold" style={{ color: isActive ? s.color : isDone ? '#64748b' : '#1e2150' }}>
                        {s.short}
                      </div>
                      <div className="hidden md:block text-[9px]" style={{ color: '#4a5280' }}>{s.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Stage card */}
            <motion.div
              className="rounded-2xl border overflow-hidden"
              style={{ background: '#0e0f26', borderColor: `${currentS.color}30` }}
              animate={{ boxShadow: `0 0 40px ${currentS.color}0a, 0 0 1px ${currentS.color}30` }}
            >
              {/* Card header */}
              <div
                className="flex items-center gap-3 px-5 py-4 border-b"
                style={{ borderColor: `${currentS.color}20`, background: `${currentS.color}07` }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${currentS.color}20`, border: `1px solid ${currentS.color}40` }}
                >
                  <currentS.icon size={16} style={{ color: currentS.color }} />
                </div>
                <div>
                  <div className="text-[10px] font-medium" style={{ color: '#4a5280' }}>Stage {stage + 1} of {STAGES.length}</div>
                  <div className="font-bold text-white text-base leading-tight">{currentS.label}</div>
                </div>
                <div className="ml-auto text-xs mono" style={{ color: currentS.color }}>{currentS.desc}</div>
              </div>

              {/* Stage body */}
              <div className="p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stage}
                    initial={{ opacity: 0, x: 20, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: -20, filter: 'blur(6px)' }}
                    transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <ActiveStage {...stageProps[stage]} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between px-5 py-3 border-t" style={{ borderColor: '#1e2150' }}>
                <button
                  onClick={() => setStage(s => s - 1)}
                  disabled={!canGoPrev}
                  className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-xl border transition-all disabled:opacity-25"
                  style={{ borderColor: '#1e2150', color: '#64748b' }}
                >
                  <ChevronLeft size={15} /> Previous
                </button>
                <div className="flex gap-1.5">
                  {STAGES.map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                      style={{ background: i === stage ? currentS.color : '#1e2150' }} />
                  ))}
                </div>
                <button
                  onClick={() => setStage(s => s + 1)}
                  disabled={!canGoNext}
                  className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-xl border font-semibold transition-all disabled:opacity-25"
                  style={{ borderColor: currentS.color, color: currentS.color, background: `${currentS.color}10` }}
                >
                  Next <ChevronRight size={15} />
                </button>
              </div>
            </motion.div>
          </div>

          {/* ── Quick links bar ───────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center gap-3 rounded-2xl border px-5 py-4"
            style={{ borderColor: '#1e2150', background: '#0e0f26' }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#4a5280' }}>Quick Links</span>
            {[
              { label:'Eureka Docs', href:'https://docs.eurekabuilder.xyz', icon: Cpu },
              { label:'Submit Bundle', href:'https://docs.eurekabuilder.xyz/bundle', icon: Zap },
              { label:'RPC Endpoint', href:'https://rpc.eurekabuilder.xyz', icon: Link },
            ].map(l => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all hover:border-purple-500/50"
                style={{ borderColor: '#1e2150', color: '#64748b' }}
              >
                <l.icon size={11} />
                {l.label}
              </a>
            ))}
            <span className="ml-auto text-[10px] mono" style={{ color: '#1e2150' }}>
              {isEureka ? '⚡ Eureka RPC' : '🌐 Standard RPC'}
            </span>
          </motion.div>

          {/* ── Footer ───────────────────────────────────────────────── */}
          <footer className="text-center pb-6">
            <div className="text-xs" style={{ color: '#1e2150' }}>
              Engineered for the{' '}
              <a href="https://eurekabuilder.xyz" target="_blank" rel="noreferrer"
                className="hover:underline" style={{ color: '#8a2be2' }}>
                Eureka Builder Ecosystem
              </a>
              {' '}by{' '}
              <a href="https://github.com/idkzd" target="_blank" rel="noreferrer"
                className="hover:underline font-semibold" style={{ color: '#00ffcc' }}>
                idkzd
              </a>
              {' '}| 2026
            </div>
          </footer>

        </main>
      </div>
    </div>
  );
}
