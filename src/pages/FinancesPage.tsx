import React, { useState } from 'react';
import { 
  Wallet, 
  CreditCard, 
  History, 
  Download, 
  Upload, 
  AlertCircle, 
  CheckCircle2,
  ArrowUpRight,
  Plus,
  Zap
} from 'lucide-react';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';
import { Modal } from '../components/UI/Modal';
import { cn } from '../lib/utils';
import { connectMetaMask } from '../lib/web3';

const TRANSACTIONS = [
  { id: 'TX-9021', date: '2023-09-01', description: 'Tuition Fee - Semester 1', amount: 2500, status: 'Paid', method: 'Visa **** 4242' },
  { id: 'TX-8842', date: '2023-08-15', description: 'Lab Access Fee', amount: 150, status: 'Paid', method: 'MasterCard **** 8812' },
  { id: 'TX-8710', date: '2023-08-10', description: 'Library Membership', amount: 50, status: 'Paid', method: 'Internal Credit' },
  { id: 'TX-9105', date: '2023-10-01', description: 'Exam Retake Fee', amount: 100, status: 'Pending', method: '-' },
];

export const FinancesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'metamask'>('card');
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleConnectMetaMask = async () => {
    try {
      setError(null);
      const address = await connectMetaMask();
      setWalletAddress(address);
      setPaymentMethod('metamask');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-itu-cyan-light uppercase tracking-tighter">Financial Center</h2>
          <p className="text-sm text-itu-cyan/40">Manage your payments, invoices, and balances</p>
        </div>
        <Button className="gap-2" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Make Payment
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Balance Card */}
        <Card className="lg:col-span-1 bg-gradient-to-br from-itu-card to-itu-bg border-itu-cyan/30">
          <div className="flex justify-between items-start mb-8">
            <div className="p-3 rounded-xl bg-itu-cyan/10 text-itu-cyan">
              <Wallet size={28} />
            </div>
            <div className="text-right">
              <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest">Current Balance</p>
              <h3 className="text-3xl font-bold text-itu-cyan-light mt-1">$100.00</h3>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertCircle className="text-rose-500" size={18} />
                <span className="text-xs font-bold text-rose-400">Pending Debt</span>
              </div>
              <span className="text-sm font-bold text-rose-400">$100.00</span>
            </div>
            
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-emerald-500" size={18} />
                <span className="text-xs font-bold text-emerald-400">Paid to Date</span>
              </div>
              <span className="text-sm font-bold text-emerald-400">$2,700.00</span>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-itu-cyan/10">
            <p className="text-[10px] text-itu-cyan/30 uppercase tracking-widest mb-4">Quick Actions</p>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" size="sm" className="text-[10px] gap-2">
                <Download size={14} /> Statement
              </Button>
              <Button variant="outline" size="sm" className="text-[10px] gap-2">
                <Upload size={14} /> Invoice
              </Button>
            </div>
          </div>
        </Card>

        {/* Payment History */}
        <Card title="Transaction History" subtitle="Recent financial activities" className="lg:col-span-2">
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left text-xs">
              <thead className="text-itu-cyan/40 uppercase tracking-widest border-b border-itu-cyan/10">
                <tr>
                  <th className="pb-4 font-medium">ID</th>
                  <th className="pb-4 font-medium">Description</th>
                  <th className="pb-4 font-medium">Amount</th>
                  <th className="pb-4 font-medium">Status</th>
                  <th className="pb-4 font-medium text-right">Method</th>
                </tr>
              </thead>
              <tbody className="text-itu-cyan-light">
                {TRANSACTIONS.map((tx, i) => (
                  <tr key={i} className="border-b border-itu-cyan/5 hover:bg-itu-cyan/5 transition-colors group">
                    <td className="py-4 font-mono text-itu-cyan/40">{tx.id}</td>
                    <td className="py-4">
                      <p className="font-bold">{tx.description}</p>
                      <p className="text-[10px] text-itu-cyan/30">{tx.date}</p>
                    </td>
                    <td className="py-4 font-bold">${tx.amount}</td>
                    <td className="py-4">
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                        tx.status === 'Paid' ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                      )}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-4 text-right text-itu-cyan/40 font-mono">{tx.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Button variant="ghost" size="sm" className="w-full mt-4 text-[10px]">View Full History</Button>
        </Card>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Secure Payment Terminal">
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-itu-bg/60 border border-itu-cyan/20">
            <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest mb-1">Amount to Pay</p>
            <h4 className="text-2xl font-bold text-itu-cyan">$100.00</h4>
          </div>

          <div className="flex gap-2 p-1 bg-itu-bg/50 rounded-lg border border-itu-cyan/10">
            <button 
              onClick={() => setPaymentMethod('card')}
              className={cn(
                "flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded transition-all",
                paymentMethod === 'card' ? "bg-itu-cyan text-itu-bg" : "text-itu-cyan/40 hover:text-itu-cyan/60"
              )}
            >
              Credit Card
            </button>
            <button 
              onClick={() => setPaymentMethod('metamask')}
              className={cn(
                "flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded transition-all",
                paymentMethod === 'metamask' ? "bg-itu-cyan text-itu-bg" : "text-itu-cyan/40 hover:text-itu-cyan/60"
              )}
            >
              MetaMask
            </button>
          </div>
          
          {paymentMethod === 'card' ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Card Number</label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-itu-cyan/40" size={18} />
                  <input type="text" placeholder="**** **** **** ****" className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-itu-cyan transition-all" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">Expiry</label>
                  <input type="text" placeholder="MM/YY" className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-itu-cyan/40 uppercase tracking-widest ml-1">CVC</label>
                  <input type="password" placeholder="***" className="w-full bg-itu-bg border border-itu-cyan/20 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-itu-cyan transition-all" />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {walletAddress ? (
                <div className="p-4 rounded-xl bg-itu-cyan/5 border border-itu-cyan/20">
                  <p className="text-[10px] text-itu-cyan/40 uppercase tracking-widest mb-2">Connected Wallet</p>
                  <p className="text-xs font-mono text-itu-cyan truncate">{walletAddress}</p>
                  <div className="mt-4 flex items-center gap-2 text-[10px] text-emerald-400">
                    <CheckCircle2 size={14} />
                    <span>Wallet ready for transaction</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="p-8 border-2 border-dashed border-itu-cyan/20 rounded-xl text-center">
                    <Zap className="mx-auto text-itu-cyan/20 mb-2" size={32} />
                    <p className="text-xs text-itu-cyan/40 mb-4">Connect your MetaMask wallet to pay with ETH/USDT</p>
                    <Button onClick={handleConnectMetaMask} size="sm" className="gap-2">
                      Connect Wallet
                    </Button>
                  </div>
                  {error && (
                    <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center gap-2 text-[10px] text-rose-400">
                      <AlertCircle size={14} />
                      <span>{error}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button glow className="flex-1" disabled={paymentMethod === 'metamask' && !walletAddress}>
              {paymentMethod === 'metamask' ? 'Pay with Crypto' : 'Process Payment'}
            </Button>
          </div>
          
          <p className="text-[8px] text-itu-cyan/20 text-center font-mono uppercase tracking-widest">
            Encrypted via ITU-SEC-GCM-256
          </p>
        </div>
      </Modal>
    </div>
  );
};
