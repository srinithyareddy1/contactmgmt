import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import api from '../api';

export default function ContactForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumbers: '',
    emailAddresses: '',
    address: '',
    companyName: '',
    jobTitle: '',
    birthday: '',
    label: '',
    notes: ''
  });

  useEffect(() => {
    if (id) {
      api.get(`/${id}`).then(res => {
        if (res.data) setFormData(res.data);
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData };
      if (!payload.birthday) {
        payload.birthday = null;
      }
      if (id) {
        await api.put(`/${id}`, payload);
      } else {
        await api.post('', payload);
      }
      navigate('/');
    } catch (err) {
      console.error(err);
      alert("Error saving contact: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <button className="btn btn-outline" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Back
        </button>
      </div>

      <div className="form-card">
        <h2 style={{ marginBottom: '24px', color: 'var(--primary)' }}>
          {id ? 'Edit Contact' : 'Create New Contact'}
        </h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group full-width">
            <label>Full Name</label>
            <input name="fullName" value={formData.fullName} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Phone Numbers (comma separated)</label>
            <input name="phoneNumbers" value={formData.phoneNumbers} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Email Addresses (comma separated)</label>
            <input name="emailAddresses" type="email" value={formData.emailAddresses} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Company Name</label>
            <input name="companyName" value={formData.companyName} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Job Title</label>
            <input name="jobTitle" value={formData.jobTitle} onChange={handleChange} />
          </div>

          <div className="form-group full-width">
            <label>Address</label>
            <input name="address" value={formData.address} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Birthday</label>
            <input name="birthday" type="date" value={formData.birthday || ''} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Label</label>
            <select name="label" value={formData.label} onChange={handleChange}>
              <option value="">None</option>
              <option value="Family">Family</option>
              <option value="Friends">Friends</option>
              <option value="Work">Work</option>
              <option value="Clients">Clients</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label>Notes</label>
            <textarea name="notes" rows="4" value={formData.notes} onChange={handleChange}></textarea>
          </div>

          <div className="form-group full-width" style={{ marginTop: '16px' }}>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              <Save size={20} /> {id ? 'Update Contact' : 'Save Contact'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
