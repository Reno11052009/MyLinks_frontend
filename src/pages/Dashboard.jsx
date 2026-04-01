import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ExternalLink, Link as LinkIcon, ShoppingBag, Settings as SettingsIcon, Wallet } from 'lucide-react';
import LinksTab from '../components/LinksTab';
import StoreTab from '../components/StoreTab';
import SettingsTab from '../components/SettingsTab';
import WalletTab from '../components/WalletTab';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('links');

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>Welcome, <span className="gradient-text">{user?.username}</span></h1>
          <p>Manage your links, store products, and profile settings.</p>
        </div>
        <a href={`/${user?.username}`} target="_blank" rel="noreferrer" className="btn btn-secondary">
          <ExternalLink size={18}/> View Public Page
        </a>
      </header>

      <div className="tabs-container" style={{marginBottom: '2rem', display: 'flex', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem'}}>
        <button 
          className={`tab-btn ${activeTab === 'links' ? 'active' : ''}`} 
          onClick={() => setActiveTab('links')}
          style={{background: 'transparent', color: activeTab === 'links' ? '#fff' : '#aaa', border: 'none', borderBottom: activeTab === 'links' ? '2px solid #fff' : 'none', padding: '0.5rem 1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem'}}
        >
          <LinkIcon size={18} /> Links
        </button>
        <button 
          className={`tab-btn ${activeTab === 'store' ? 'active' : ''}`} 
          onClick={() => setActiveTab('store')}
          style={{background: 'transparent', color: activeTab === 'store' ? '#fff' : '#aaa', border: 'none', borderBottom: activeTab === 'store' ? '2px solid #fff' : 'none', padding: '0.5rem 1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem'}}
        >
          <ShoppingBag size={18} /> Store
        </button>
        <button 
          className={`tab-btn ${activeTab === 'wallet' ? 'active' : ''}`} 
          onClick={() => setActiveTab('wallet')}
          style={{background: 'transparent', color: activeTab === 'wallet' ? '#fff' : '#aaa', border: 'none', borderBottom: activeTab === 'wallet' ? '2px solid #fff' : 'none', padding: '0.5rem 1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem'}}
        >
          <Wallet size={18} /> Wallet
        </button>
        <button 
          className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`} 
          onClick={() => setActiveTab('settings')}
          style={{background: 'transparent', color: activeTab === 'settings' ? '#fff' : '#aaa', border: 'none', borderBottom: activeTab === 'settings' ? '2px solid #fff' : 'none', padding: '0.5rem 1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem'}}
        >
          <SettingsIcon size={18} /> Settings
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'links' && <LinksTab />}
        {activeTab === 'store' && <StoreTab />}
        {activeTab === 'wallet' && <WalletTab />}
        {activeTab === 'settings' && <SettingsTab />}
      </div>
    </div>
  );
};

export default Dashboard;
