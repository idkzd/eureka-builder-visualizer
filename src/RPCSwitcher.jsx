import { motion } from 'framer-motion';
import { Zap, Globe } from 'lucide-react';
import { EUREKA_RPC, STANDARD_RPC } from './blockchain';

export default function RPCSwitcher({ activeRpc, onSwitch }) {
  const isEureka = activeRpc === EUREKA_RPC;

  return (
    <div
      className="flex items-center rounded-xl border overflow-hidden text-xs font-semibold"
      style={{ borderColor: '#1e2150', background: '#0e0f26' }}
    >
      {/* Eureka side */}
      <button
        onClick={() => onSwitch(EUREKA_RPC)}
        className="relative flex items-center gap-1.5 px-3 py-2 transition-all duration-200"
        style={{
          color:      isEureka ? '#00ffcc' : '#4a5280',
          background: isEureka ? 'rgba(0,255,204,0.08)' : 'transparent',
        }}
      >
        {isEureka && (
          <motion.span
            layoutId="rpc-pill"
            className="absolute inset-0 rounded-l-xl"
            style={{ background: 'rgba(0,255,204,0.06)', border: '1px solid rgba(0,255,204,0.25)' }}
          />
        )}
        <Zap size={11} className="relative z-10" />
        <span className="relative z-10">Eureka RPC</span>
      </button>

      <div style={{ width: 1, background: '#1e2150', alignSelf: 'stretch' }} />

      {/* Standard side */}
      <button
        onClick={() => onSwitch(STANDARD_RPC)}
        className="relative flex items-center gap-1.5 px-3 py-2 transition-all duration-200"
        style={{
          color:      !isEureka ? '#c8d0e8' : '#4a5280',
          background: !isEureka ? 'rgba(200,208,232,0.04)' : 'transparent',
        }}
      >
        {!isEureka && (
          <motion.span
            layoutId="rpc-pill"
            className="absolute inset-0 rounded-r-xl"
            style={{ background: 'rgba(200,208,232,0.04)', border: '1px solid rgba(200,208,232,0.15)' }}
          />
        )}
        <Globe size={11} className="relative z-10" />
        <span className="relative z-10">Standard RPC</span>
      </button>
    </div>
  );
}
