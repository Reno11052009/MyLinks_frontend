import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axiosConfig';

const SettingsTab = () => {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({ bio: '', username: '', email: '' });
  const [profilePicFile, setProfilePicFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      if (!user) return;
      const res = await api.get(`/auth/profile`);
      setFormData({
        bio: res.data.bio || '',
        username: res.data.username || '',
        email: res.data.email || ''
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSuccessMsg('');
    setSubmitting(true);
    
    // We update via a multipart form
    const data = new FormData();
    data.append('bio', formData.bio);
    
    if (profilePicFile) {
      data.append('profile_pic', profilePicFile);
    }

    try {
      await api.put(`/auth/profile`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSuccessMsg('Profile updated successfully!');
      fetchProfile();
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
      setProfilePicFile(e.target.files[0]);
    }
  };

  if (loading) return <div>Loading settings...</div>;

  return (
    <div className="dashboard-grid fade-in">
      <div className="dashboard-form-col" style={{flex: '1', maxWidth: '600px', margin: '0 auto'}}>
        <div className="glass-panel p-6">
          <h3 className="section-title">Profile Settings</h3>
          <form onSubmit={handleSubmit} className="link-form" encType="multipart/form-data">
            {submitError && <div className="auth-error" style={{marginBottom: '1rem'}}>{submitError}</div>}
            {successMsg && <div className="auth-success" style={{color: '#10B981', marginBottom: '1rem', background: 'rgba(16, 185, 129, 0.1)', padding: '0.75rem', borderRadius: '8px'}}>{successMsg}</div>}
            
            <div className="form-group">
              <label>Username</label>
              <input type="text" className="input-field" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} required disabled />
              <small style={{color: 'var(--text-secondary)'}}>Username cannot be changed currently.</small>
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" className="input-field" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea className="input-field" value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} rows="4" placeholder="Tell visitors about yourself..."></textarea>
            </div>

            <div className="form-group">
              <label>Profile Picture</label>
              <input type="file" className="input-field" accept="image/*" onChange={handleImageChange} />
              <small style={{color: 'var(--text-secondary)'}}>Upload a new avatar to replace the default one.</small>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary w-full" disabled={submitting}>
                {submitting ? 'Updating Profile...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SettingsTab;
