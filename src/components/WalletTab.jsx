import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axiosConfig';
import { Wallet, CreditCard, ArrowRight } from 'lucide-react';
import '../pages/Dashboard.css';

const WalletTab = () => {
  const { user } = useContext(AuthContext);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const res = await api.get(`/auth/profile`);
        // if backend sends string decimal, parseFloat
        setBalance(parseFloat(res.data.balance) || 0);
      } catch (err) {
        console.error("Error fetching balance:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBalance();
  }, [user]);

  const requestWithdrawal = () => {
    alert("Withdrawal requested! Our admin will process this to your registered bank account soon.");
  };

  return (
    <div className="wallet-tab animate-fade-in glass-panel" style={{padding: '2rem'}}>
      <h2 style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem'}}>
        <Wallet /> My Wallet
      </h2>

      {loading ? (
        <div className="loader" style={{margin: '2rem auto'}}>Loading...</div>
      ) : (
        <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
          
          <div className="balance-card" style={{
            background: 'linear-gradient(135deg, var(--accent-primary) 0%, #ff4b2b 100%)',
            padding: '2rem',
            borderRadius: '1rem',
            color: 'white',
            boxShadow: '0 10px 30px rgba(255, 65, 108, 0.3)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <h4 style={{margin: 0, opacity: 0.9, fontWeight: 'normal'}}>Total Available Balance</h4>
            <h1 style={{fontSize: '3.5rem', margin: '0.5rem 0', fontWeight: '800'}}>Rp{balance.toLocaleString()}</h1>
            <p style={{margin: 0, opacity: 0.8, fontSize: '0.9rem'}}>Accumulated from store sales</p>
            <CreditCard size={120} style={{position: 'absolute', right: '-20px', bottom: '-20px', opacity: 0.1}} />
          </div>

          <div className="withdrawal-section glass-panel" style={{padding: '1.5rem', background: 'rgba(255,255,255,0.03)'}}>
            <h3>Withdraw Funds</h3>
            <p style={{color: 'var(--text-secondary)', marginBottom: '1.5rem'}}>
              Transfer your store earnings to your bank account. Minimum withdrawal is Rp50,000.
            </p>
            <button 
              className="btn btn-primary" 
              onClick={requestWithdrawal}
              disabled={balance < 50000}
              style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}
            >
              Request Withdrawal <ArrowRight size={16} />
            </button>
            {balance < 50000 && (
               <small style={{display: 'block', marginTop: '0.5rem', color: 'var(--text-muted)'}}>
                 * You need at least Rp50,000 to withdraw.
               </small>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default WalletTab;
