/* Live presale wallet balance — reads USDC + ETH from Base network */
(function () {
  const RPC = 'https://mainnet.base.org';
  const WALLET = '0x7A329d5A159f4025ddCfB1a78aE3809Fa824659c';
  const USDC = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'; // Base USDC
  const USDC_DECIMALS = 6;

  async function rpc(method, params) {
    const r = await fetch(RPC, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', method, params, id: 1 })
    });
    const j = await r.json();
    return j.result;
  }

  async function getETH() {
    const hex = await rpc('eth_getBalance', [WALLET, 'latest']);
    return parseInt(hex, 16) / 1e18;
  }

  async function getUSDC() {
    // balanceOf(address) selector = 0x70a08231
    const data = '0x70a08231' + WALLET.slice(2).padStart(64, '0');
    const hex = await rpc('eth_call', [{ to: USDC, data }, 'latest']);
    return parseInt(hex, 16) / Math.pow(10, USDC_DECIMALS);
  }

  function fmt(n, decimals) {
    return n.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  async function update() {
    try {
      const [eth, usdc] = await Promise.all([getETH(), getUSDC()]);

      // Update all elements with these data attributes
      document.querySelectorAll('[data-balance="usdc"]').forEach(el => {
        el.textContent = '$' + fmt(usdc, 2);
        el.classList.add('loaded');
      });
      document.querySelectorAll('[data-balance="eth"]').forEach(el => {
        el.textContent = fmt(eth, 4) + ' ETH';
        el.classList.add('loaded');
      });
      document.querySelectorAll('[data-balance="total-usd"]').forEach(el => {
        // Rough ETH price estimate — for display only
        // In production, pull from Aerodrome or CoinGecko
        const ethPrice = 3200; // approximate
        const total = usdc + eth * ethPrice;
        el.textContent = '$' + fmt(total, 2);
        el.classList.add('loaded');
      });
    } catch (e) {
      console.warn('Balance fetch failed:', e);
    }
  }

  // Run on load + refresh every 30s
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', update);
  } else {
    update();
  }
  setInterval(update, 30000);
})();
