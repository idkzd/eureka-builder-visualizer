// Realistic demo data — used when no wallet is connected or RPC fails

export const DEMO_BLOCK = {
  number:    21_847_332,
  timestamp: 1711656000,
  gasUsed:   14_928_711,
  gasLimit:  30_000_000,
  baseFee:   '12.4',
  txCount:   187,
};

export const DEMO_TXS = [
  { hash:'0x4f9a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a', short:'0x4f9a1b…f8a', gas:'14.2', value:'1.8200', asset:'ETH',   protocol:'Uniswap V3', from:'0xAb12…34Cd', to:'0x1234…5678', type:'transfer' },
  { hash:'0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b', short:'0x1a2b3c…a0b', gas:'22.7', value:'5420.00', asset:'USDC',  protocol:'Curve',      from:'0xBc34…56De', to:'0x2345…6789', type:'call'     },
  { hash:'0x9d8c7b6a5f4e3d2c1b0a9d8c7b6a5f4e3d2c1b0a', short:'0x9d8c7b…b0a', gas:'8.1',  value:'0.0041', asset:'WETH',  protocol:'Balancer',   from:'0xCd56…78Ef', to:'0x3456…7890', type:'call'     },
  { hash:'0x5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d', short:'0x5e4d3c…e6d', gas:'31.5', value:'0.5000', asset:'ETH',   protocol:'1inch',      from:'0xDe78…90Fg', to:'0x4567…8901', type:'transfer' },
  { hash:'0x2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f3e', short:'0x2f1e0d…4f3e',gas:'11.0', value:'12000.00',asset:'USDT', protocol:'Aave',       from:'0xEf90…12Gh', to:'0x5678…9012', type:'call'     },
  { hash:'0xb0a9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1', short:'0xb0a9f8…2a1', gas:'19.3', value:'3.1400', asset:'ETH',   protocol:'Compound',   from:'0xFg12…34Hi', to:'0x6789…0123', type:'transfer' },
  { hash:'0x7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b', short:'0x7c6b5a…c8b', gas:'6.8',  value:'0.0000', asset:'DAI',   protocol:'Uniswap V3', from:'0xGh34…56Ij', to:'0x7890…1234', type:'call'     },
  { hash:'0x3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d', short:'0x3e2d1c…e4d', gas:'44.2', value:'0.2200', asset:'WBTC', protocol:'Curve',      from:'0xHi56…78Jk', to:'0x8901…2345', type:'transfer' },
  { hash:'0xf5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6', short:'0xf5e4d3…f7e6',gas:'17.6', value:'850.00', asset:'USDC',  protocol:'Balancer',   from:'0xIj78…90Kl', to:'0x9012…3456', type:'call'     },
  { hash:'0x0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c', short:'0x0d9c8b…d1c', gas:'9.4',  value:'0.6700', asset:'ETH',   protocol:'1inch',      from:'0xJk90…12Lm', to:'0x0123…4567', type:'transfer' },
  { hash:'0xa9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0', short:'0xa9b8c7…a1b0',gas:'25.1', value:'2200.00',asset:'USDT', protocol:'Aave',       from:'0xKl12…34Mn', to:'0x1234…5678', type:'call'     },
  { hash:'0x6f5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e', short:'0x6f5e4d…8f7e',gas:'13.8', value:'4.9100', asset:'ETH',   protocol:'Compound',   from:'0xLm34…56No', to:'0x2345…6789', type:'transfer' },
];

export const DEMO_MEV = {
  opportunities: [
    { type:'Arbitrage', id:'arb-1', profit:'0.142 ETH', path:['Uniswap V3','WETH/USDC','Curve'], confidence:92, color:'#00ffcc' },
    { type:'Sandwich',  id:'sw-1',  profit:'0.087 ETH', path:['Victim Tx','Frontrun','Backrun'], confidence:78, color:'#ff6b35' },
    { type:'Arbitrage', id:'arb-2', profit:'0.063 ETH', path:['Balancer','USDT/DAI','1inch'],    confidence:85, color:'#00ffcc' },
  ],
};

export const DEMO_BUNDLES = [
  { id:'B1', label:'Flashloan Arb',  txCount:3, gas:420_000, profit:'0.142', credit:'12.5 ETH', priority:'HIGH',   color:'#00ffcc' },
  { id:'B2', label:'Sandwich',       txCount:3, gas:280_000, profit:'0.087', credit:'0 ETH',    priority:'MEDIUM', color:'#ff6b35' },
  { id:'B3', label:'User Swaps x7',  txCount:7, gas:840_000, profit:'0.024', credit:'0 ETH',    priority:'LOW',    color:'#8a2be2' },
  { id:'B4', label:'DEX Arb',        txCount:2, gas:190_000, profit:'0.063', credit:'8.2 ETH',  priority:'HIGH',   color:'#00ffcc' },
];

export const DEMO_SETTLEMENT = {
  blockNumber:     21_847_333,
  gasUsed:         14_928_711,
  gasLimit:        30_000_000,
  baseFee:         '12.4',
  mevReward:       '0.316',
  flashloanCredit: '20.7',
  validatorReward: '0.284',
  inclusionTime:   '340ms',
  txCount:         187,
  builderProfit:   '0.032',
  isEurekaBlock:   true,
};
