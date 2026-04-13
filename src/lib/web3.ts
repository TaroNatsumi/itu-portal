
export async function connectMetaMask() {
  if (typeof window.ethereum !== 'undefined') {
    try {
      // Request account access
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      return accounts[0];
    } catch (error) {
      console.error('Failed to connect to MetaMask:', error);
      throw new Error('Failed to connect to MetaMask');
    }
  } else {
    throw new Error('MetaMask is not installed');
  }
}

declare global {
  interface Window {
    ethereum?: any;
  }
}
