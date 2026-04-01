import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const StoreTab = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({ 
    name: '', description: '', price: '', product_type: 'Digital', checkout_url: '' 
  });
  const [imageFile, setImageFile] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitting(true);
    
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('product_type', formData.product_type);
    data.append('checkout_url', formData.checkout_url);
    if (imageFile) {
      data.append('image', imageFile);
    }

    try {
      if (isEditing) {
        await api.put(`/products/${currentId}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await api.post('/products', data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      resetForm();
      fetchProducts();
    } catch (err) {
      console.error(err);
      if (err.response?.data) {
        setSubmitError(typeof err.response.data === 'string' ? err.response.data : JSON.stringify(err.response.data));
      } else {
        setSubmitError(err.message || 'An error occurred');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData({ name: '', description: '', price: '', product_type: 'Digital', checkout_url: '' });
    setImageFile(null);
    setSubmitError('');
  };

  const handleEdit = (prod) => {
    setIsEditing(true);
    setCurrentId(prod.id);
    setFormData({ 
      name: prod.name, 
      description: prod.description, 
      price: prod.price, 
      product_type: prod.product_type,
      checkout_url: prod.checkout_url
    });
    setImageFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await api.delete(`/products/${id}`);
        fetchProducts();
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading) return <div>Loading products...</div>;

  return (
    <div className="dashboard-grid fade-in">
      <div className="dashboard-form-col">
        <div className="glass-panel p-6 sticky-col">
          <h3 className="section-title">
            {isEditing ? 'Edit Product' : 'Add New Product'}
          </h3>
          <form onSubmit={handleSubmit} className="link-form" encType="multipart/form-data">
            {submitError && <div className="auth-error" style={{marginBottom: '1rem'}}>{submitError}</div>}
            
            <div className="form-group">
              <label>Product Name</label>
              <input type="text" className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            </div>

            <div className="form-group">
              <label>Description (Optional)</label>
              <textarea className="input-field" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows="3"></textarea>
            </div>

            <div className="form-group">
              <label>Price</label>
              <input type="number" step="0.01" className="input-field" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
            </div>

            <div className="form-group">
              <label>Product Type</label>
              <select className="input-field" value={formData.product_type} onChange={e => setFormData({...formData, product_type: e.target.value})}>
                <option value="Digital">Digital</option>
                <option value="Physical">Physical</option>
              </select>
            </div>

            <div className="form-group">
              <label>Image Upload {isEditing && "(Leave blank to keep current)"}</label>
              <input type="file" className="input-field" accept="image/*" onChange={handleImageChange} />
            </div>

            <div className="form-group">
              <label>Checkout/Contact URL</label>
              <input type="url" className="input-field" value={formData.checkout_url} onChange={e => setFormData({...formData, checkout_url: e.target.value})} required />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary w-full" disabled={submitting}>
                {submitting ? 'Saving...' : isEditing ? 'Update Product' : <><Plus size={18}/> Add Product</>}
              </button>
              {isEditing && (
                <button type="button" className="btn btn-secondary w-full mt-2" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="dashboard-list-col">
        <h3 className="section-title">Your Products ({products.length})</h3>
        
        <div className="links-list">
          {products.length === 0 ? (
            <div className="empty-state glass-panel">
              <p>You haven't listed any products yet.</p>
            </div>
          ) : (
            products.map(prod => (
              <div key={prod.id} className="link-card glass-panel flex" style={{alignItems: 'center', gap: '1rem'}}>
                {prod.image && (
                  <img src={prod.image} alt={prod.name} style={{width: '64px', height: '64px', objectFit: 'cover', borderRadius: '8px'}} />
                )}
                <div className="link-card-content" style={{flex: 1}}>
                  <h4>{prod.name}</h4>
                  <p style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>${prod.price} • {prod.product_type}</p>
                </div>
                
                <div className="link-card-actions">
                  <div className="action-buttons">
                    <button className="action-btn" onClick={() => handleEdit(prod)}>
                      <Edit2 size={16} />
                    </button>
                    <button className="action-btn text-danger" onClick={() => handleDelete(prod.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default StoreTab;
