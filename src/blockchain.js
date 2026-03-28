import { createPublicClient, http, formatEther, formatGwei } from 'viem';
import { mainnet } from 'viem/chains';

export const EUREKA_RPC   = 'https://rpc.eurekabuilder.xyz';
export const STANDARD_RPC = 'https://cloudflare-eth.com';

export function getClient(rpcUrl) {
  return createPublicClient({
    chain: mainnet,
    transport: http(rpcUrl, { timeout: 8_000 }),
  });
}

/**
 * Fetch the latest block with transactions.
 * Returns a simplified display object.
 */
export async function fetchLatestBlock(rpcUrl = EUREKA_RPC) {
  const client = getClient(rpcUrl);
  const block = await client.getBlock({ blockTag: 'latest', includeTransactions: true });
  return {
    number:    Number(block.number),
    timestamp: Number(block.timestamp),
    gasUsed:   Number(block.gasUsed),
    gasLimit:  Number(block.gasLimit),
    baseFee:   block.baseFeePerGas ? formatGwei(block.baseFeePerGas) : '0',
    txCount:   block.transactions.length,
    txs:       block.transactions.slice(0, 20).map(formatTx),
  };
}

const ASSETS = ['ETH', 'USDC', 'USDT', 'WETH', 'DAI', 'WBTC'];
const PROTOCOLS = ['Uniswap V3', 'Curve', 'Balancer', '1inch', 'Aave', 'Compound'];

export function formatTx(tx) {
  const idxA = parseInt(tx.hash.slice(-2), 16);
  const idxP = parseInt(tx.hash.slice(-4, -2), 16);
  const rawVal = Number(formatEther(tx.value || 0n));

  return {
    hash:     tx.hash,
    short:    `${tx.hash.slice(0, 8)}…${tx.hash.slice(-6)}`,
    gas:      tx.gasPrice ? parseFloat(formatGwei(tx.gasPrice)).toFixed(1) : '0',
    value:    rawVal.toFixed(rawVal > 1 ? 2 : 4),
    asset:    ASSETS[idxA % ASSETS.length],
    protocol: PROTOCOLS[idxP % PROTOCOLS.length],
    from:     tx.from ? `${tx.from.slice(0, 6)}…${tx.from.slice(-4)}` : '0x???',
    to:       tx.to   ? `${tx.to.slice(0,   6)}…${tx.to.slice(-4)}`   : 'Contract',
    type:     tx.value > 0n ? 'transfer' : 'call',
  };
}
