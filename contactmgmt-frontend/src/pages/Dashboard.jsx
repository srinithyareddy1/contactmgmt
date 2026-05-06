import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Plus, Edit2, Trash2, Star, StarOff, MoreVertical } from 'lucide-react';
import api from '../api';

export default function Dashboard({ filter }) {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchContacts();
  }, [search]);

  const fetchContacts = async () => {
    try {
      let res;
      if (search.trim()) {
        res = await api.get(`/search?query=${search}`);
      } else {
        res = await api.get('');
      }
      setContacts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSoftDelete = async (id) => {
    try {
      await api.delete(`/${id}`);
      fetchContacts();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleFavorite = async (contact) => {
    try {
      await api.put(`/${contact.id}`, { ...contact, favorite: !contact.favorite });
      fetchContacts();
    } catch (err) {
      console.error(err);
    }
  };

  const displayedContacts = filter === 'favorites' ? contacts.filter(c => c.favorite) : contacts;

  return (
    <div>
      <div className="top-bar">
        <div className="search-box">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Search contacts by name, email, phone..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Link to="/new" className="btn btn-primary" style={{ textDecoration: 'none' }}>
          <Plus size={20} /> Create Contact
        </Link>
      </div>

      <h2 style={{ marginBottom: '24px' }}>
        {filter === 'favorites' ? 'Favorite Contacts' : 'All Contacts'} ({displayedContacts.length})
      </h2>

      {displayedContacts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px', color: 'var(--text-muted)' }}>
          <p>No contacts found.</p>
        </div>
      ) : (
        <table className="contact-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email & Phone</th>
              <th>Job Title & Company</th>
              <th>Label</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayedContacts.map(c => (
              <tr key={c.id}>
                <td>
                  <div className="contact-profile">
                    <div className="avatar">
                      {c.fullName ? c.fullName.charAt(0).toUpperCase() : '?'}
                    </div>
                    <div>
                      <div className="contact-name">{c.fullName}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div>{c.emailAddresses}</div>
                  <div className="contact-job">{c.phoneNumbers}</div>
                </td>
                <td>
                  <div>{c.jobTitle}</div>
                  <div className="contact-job">{c.companyName}</div>
                </td>
                <td>
                  {c.label && (
                    <span style={{ padding: '4px 8px', backgroundColor: '#e5e7eb', borderRadius: '12px', fontSize: '0.8rem' }}>
                      {c.label}
                    </span>
                  )}
                </td>
                <td>
                  <div className="actions" style={{ justifyContent: 'flex-end' }}>
                    <button className="icon-btn" onClick={() => toggleFavorite(c)}>
                      {c.favorite ? <Star size={18} color="#f59e0b" fill="#f59e0b" /> : <StarOff size={18} />}
                    </button>
                    <button className="icon-btn" onClick={() => navigate(`/edit/${c.id}`)}>
                      <Edit2 size={18} />
                    </button>
                    <button className="icon-btn danger" onClick={() => handleSoftDelete(c.id)}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
