import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axiosConfig';
import { User, Link as LinkIcon, AlertCircle, ShoppingBag, X } from 'lucide-react';
import './PublicProfile.css';

const PublicProfile = () => {
  const { username } = useParams();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for checkout
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutEmail, setCheckoutEmail] = useState('');
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get(`/profile/${username}`);
        setProfileData(res.data);
      } catch (err) {
        console.error(err);
        setError("User not found");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [username]);

  const handleBuyNow = (prod) => {
    setSelectedProduct(prod);
    setCheckoutName('');
    setCheckoutEmail('');
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    if (!selectedProduct) return;
    setIsCheckoutLoading(true);
    try {
      const res = await api.post('/orders/checkout', {
        product_id: selectedProduct.id,
        buyer_name: checkoutName,
        buyer_email: checkoutEmail
      });
      
      const { token } = res.data;
      if (token && window.snap) {
        window.snap.pay(token, {
          onSuccess: function(result){
            alert("Payment success!");
            setSelectedProduct(null);
          },
          onPending: function(result){
            alert("Waiting your payment!");
            setSelectedProduct(null);
          },
          onError: function(result){
            alert("Payment failed!");
            setSelectedProduct(null);
          },
          onClose: function(){
            console.log('Customer closed the popup without finishing the payment');
          }
        });
      } else {
        alert("Payment gateway error.");
      }
    } catch (err) {
      console.error(err);
      alert("Checkout failed: " + (err.response?.data?.error || err.message));
    } finally {
      setIsCheckoutLoading(false);
    }
  };

  if (loading) return <div className="loader">Loading...</div>;
  if (error) return (
    <div className="profile-error">
      <AlertCircle size={48} className="text-danger" />
      <h2>User Not Found</h2>
      <p>The page you are looking for doesn't exist.</p>
    </div>
  );

  const { user, links, products } = profileData;
  const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

  const getAvatarUrl = (picPath) => {
    if (!picPath) return null;
    if (picPath.startsWith('http')) return picPath;
    return `${BASE_URL.replace('/api', '')}${picPath}`;
  };

  return (
    <div className="profile-container animate-fade-in">
      <header className="profile-header">
        <div className="profile-avatar">
          {user.profile_pic ? (
            <img src={getAvatarUrl(user.profile_pic)} alt={user.username} style={{width: '96px', height: '96px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.2)'}} />
          ) : (
            <User size={64} color="var(--accent-primary)"/>
          )}
        </div>
        <h1 className="profile-name">@{user.username}</h1>
        {user.bio && <p className="profile-bio">{user.bio}</p>}
      </header>

      {/* STOREFRONT SECTION */}
      {products && products.length > 0 && (
        <div className="profile-storefront" style={{marginBottom: '2rem'}}>
          <h3 className="section-title" style={{textAlign: 'center', marginBottom: '1rem', color: 'var(--text-secondary)'}}><ShoppingBag size={18} style={{display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem'}}/> Store</h3>
          <div className="products-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem', width: '100%'}}>
            {products.map(prod => (
              <div key={prod.id} className="product-card glass-panel" style={{display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '0', borderRadius: '1rem', transition: 'transform 0.2s'}}>
                {prod.image && (
                  <div className="product-image" style={{width: '100%', height: '180px', background: `url(${getAvatarUrl(prod.image)}) center/cover no-repeat`}}></div>
                )}
                <div className="product-info" style={{padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1}}>
                  <h4 style={{fontSize: '1.2rem', marginBottom: '0.5rem'}}>{prod.name}</h4>
                  <p style={{fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem', flex: 1}}>{prod.description}</p>
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <span style={{fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--accent-primary)'}}>Rp{parseInt(prod.price).toLocaleString()}</span>
                    <button onClick={() => handleBuyNow(prod)} className="btn btn-primary" style={{padding: '0.5rem 1rem', fontSize: '0.9rem'}}>Buy Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LINKS SECTION */}
      <h3 className="section-title" style={{textAlign: 'center', marginBottom: '1rem', color: 'var(--text-secondary)'}}><LinkIcon size={18} style={{display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem'}}/> Links</h3>
      <div className="profile-links">
        {links.length === 0 ? (
          <p className="no-links-msg">This user hasn't added any links yet.</p>
        ) : (
          links.map(link => (
            <a 
              key={link.id} 
              href={`${BASE_URL}/redirect/${link.id}/`} 
              target="_blank" 
              rel="noreferrer" 
              className="profile-link-card glass-panel"
            >
              <div className="link-icon"><LinkIcon size={20}/></div>
              <span className="link-title">{link.title}</span>
            </a>
          ))
        )}
      </div>

      {/* CHECKOUT MODAL */}
      {selectedProduct && (
        <div className="modal-overlay" style={{position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000}}>
          <div className="modal-content glass-panel" style={{width: '90%', maxWidth: '400px', backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: '1rem', position: 'relative'}}>
            <button onClick={() => setSelectedProduct(null)} style={{position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer'}}>
              <X size={24}/>
            </button>
            <h2 style={{marginTop: 0, marginBottom: '0.5rem'}}>Checkout</h2>
            <p style={{color: 'var(--text-secondary)', marginBottom: '1.5rem'}}>Purchase <strong>{selectedProduct.name}</strong> for Rp{parseInt(selectedProduct.price).toLocaleString()}</p>
            
            <form onSubmit={handleCheckoutSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" className="form-control" value={checkoutName} onChange={e => setCheckoutName(e.target.value)} required placeholder="John Doe"/>
              </div>
              <div className="form-group">
                <label>Your Email</label>
                <input type="email" className="form-control" value={checkoutEmail} onChange={e => setCheckoutEmail(e.target.value)} required placeholder="john@example.com"/>
              </div>
              <button type="submit" disabled={isCheckoutLoading} className="btn btn-primary" style={{marginTop: '1rem', width: '100%'}}>
                {isCheckoutLoading ? 'Processing...' : 'Pay with Midtrans'}
              </button>
            </form>
          </div>
        </div>
      )}
      
      <footer className="profile-footer">
        <a href="/">Powered by <strong>MyLinks</strong></a>
      </footer>
    </div>
  );
};

export default PublicProfile;
