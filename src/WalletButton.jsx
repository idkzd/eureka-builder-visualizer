import { motion } from 'framer-motion';
import { Wallet } from 'lucide-react';
import useWallet from './useWallet';

export default function WalletButton() {
  const { shortAddress, isConnected, isConnecting, connect, disconnect } = useWallet();

  return (
    <motion.button
      onClick={isConnected ? disconnect : connect}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-all duration-200"
      style={isConnected ? {
        background: 'rgba(0,255,204,0.08)',
        borderColor: 'rgba(0,255,204,0.4)',
        color: '#00ffcc',
        boxShadow: '0 0 16px rgba(0,255,204,0.15)',
      } : {
        background: 'rgba(138,43,226,0.12)',
        borderColor: 'rgba(138,43,226,0.5)',
        color: '#c084fc',
      }}
    >
      {/* Status dot */}
      <span
        className="w-2 h-2 rounded-full shrink-0"
        style={{
          background: isConnected ? '#00ffcc' : '#475569',
          boxShadow: isConnected ? '0 0 6px #00ffcc' : 'none',
          animation: isConnected ? 'pulse-mint 2s ease-in-out infinite' : 'none',
        }}
      />
      <Wallet size={14} />
      {isConnecting
        ? 'Connecting…'
        : isConnected
        ? shortAddress
        : 'Connect Wallet'}
    </motion.button>
  );
}
