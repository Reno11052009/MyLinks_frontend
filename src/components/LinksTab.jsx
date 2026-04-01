import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { Plus, Edit2, Trash2, BarChart2 } from 'lucide-react';

const LinksTab = () => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({ title: '', url: '' });
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchLinks();
  }, []);

  const fetchLinks = async () => {
    try {
      const res = await api.get('/links');
      setLinks(res.data);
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
    try {
      if (isEditing) {
        await api.put(`/links/${currentId}`, formData);
      } else {
        await api.post('/links', formData);
      }
      resetForm();
      fetchLinks();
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

  const resetForm = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData({ title: '', url: '' });
    setSubmitError('');
  };

  const handleEdit = (link) => {
    setIsEditing(true);
    setCurrentId(link.id);
    setFormData({ title: link.title, url: link.url });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this link?")) {
      try {
        await api.delete(`/links/${id}`);
        fetchLinks();
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading) return <div>Loading links...</div>;

  return (
    <div className="dashboard-grid fade-in">
      <div className="dashboard-form-col">
        <div className="glass-panel p-6 sticky-col">
          <h3 className="section-title">
            {isEditing ? 'Edit Link' : 'Add New Link'}
          </h3>
          <form onSubmit={handleSubmit} className="link-form">
            {submitError && <div className="auth-error" style={{marginBottom: '1rem'}}>{submitError}</div>}
            <div className="form-group">
              <label>Title</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="e.g. My Portfolio"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                required 
              />
            </div>
            <div className="form-group">
              <label>URL</label>
              <input 
                type="url" 
                className="input-field" 
                placeholder="https://example.com"
                value={formData.url}
                onChange={e => setFormData({...formData, url: e.target.value})}
                required 
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary w-full" disabled={submitting}>
                {submitting ? 'Saving...' : isEditing ? 'Update Link' : <><Plus size={18}/> Add Link</>}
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
        <h3 className="section-title">Your Links ({links.length})</h3>
        
        <div className="links-list">
          {links.length === 0 ? (
            <div className="empty-state glass-panel">
              <p>You don't have any links yet. Add one to get started!</p>
            </div>
          ) : (
            links.map(link => (
              <div key={link.id} className="link-card glass-panel">
                <div className="link-card-content">
                  <h4>{link.title}</h4>
                  <a href={link.url} target="_blank" rel="noreferrer" className="link-url">
                    {link.url}
                  </a>
                </div>
                
                <div className="link-card-actions">
                  <div className="click-count">
                    <BarChart2 size={16} /> {link.click_count} <span>clicks</span>
                  </div>
                  <div className="action-buttons">
                    <button className="action-btn" onClick={() => handleEdit(link)}>
                      <Edit2 size={16} />
                    </button>
                    <button className="action-btn text-danger" onClick={() => handleDelete(link.id)}>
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

export default LinksTab;
