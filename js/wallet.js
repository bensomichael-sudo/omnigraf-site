/* Wallet Connect Stub — Replace with RainbowKit/Web3Modal when contract is ready */
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('connect-wallet');
  if (!btn) return;

  let connected = false;

  btn.addEventListener('click', async () => {
    if (connected) {
      connected = false;
      btn.innerHTML = '<span class="dot"></span> Connect Wallet';
      return;
    }

    // Check for injected provider (MetaMask, Coinbase, etc.)
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        if (accounts.length > 0) {
          const addr = accounts[0];
          const short = addr.slice(0, 6) + '...' + addr.slice(-4);

          // Check if on Base (chainId 0x2105 = 8453)
          const chainId = await window.ethereum.request({ method: 'eth_chainId' });
          if (chainId !== '0x2105') {
            try {
              await window.ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: '0x2105' }]
              });
            } catch (switchErr) {
              if (switchErr.code === 4902) {
                await window.ethereum.request({
                  method: 'wallet_addEthereumChain',
                  params: [{
                    chainId: '0x2105',
                    chainName: 'Base',
                    nativeCurrency: { name: 'Ethereum', symbol: 'ETH', decimals: 18 },
                    rpcUrls: ['https://mainnet.base.org'],
                    blockExplorerUrls: ['https://basescan.org']
                  }]
                });
              }
            }
          }

          connected = true;
          btn.innerHTML = '<span class="dot" style="background:var(--accent-green)"></span> ' + short;
        }
      } catch (err) {
        console.error('Wallet connect failed:', err);
      }
    } else {
      // No provider — open WalletConnect or redirect
      window.open('https://metamask.io/download/', '_blank');
    }
  });
});
