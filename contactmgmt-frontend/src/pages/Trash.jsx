import { useState, useEffect } from 'react';
import { RefreshCcw, Trash2 } from 'lucide-react';
import api from '../api';

export default function Trash() {
  const [trash, setTrash] = useState([]);

  useEffect(() => {
    fetchTrash();
  }, []);

  const fetchTrash = async () => {
    try {
      const res = await api.get('/trash');
      setTrash(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRestore = async (id) => {
    try {
      await api.post(`/${id}/restore`);
      fetchTrash();
    } catch (err) {
      console.error(err);
    }
  };

  const handlePermanentDelete = async (id) => {
    if (window.confirm("Are you sure you want to permanently delete this contact?")) {
      try {
        await api.delete(`/${id}/permanent`);
        fetchTrash();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '24px', color: 'var(--danger)' }}>Trash</h2>
      <p style={{ marginBottom: '24px', color: 'var(--text-muted)' }}>
        Contacts that have been deleted. They will be permanently removed after 30 days.
      </p>

      {trash.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px', color: 'var(--text-muted)' }}>
          <p>Trash is empty.</p>
        </div>
      ) : (
        <table className="contact-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email / Phone</th>
              <th>Deleted At</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {trash.map(c => (
              <tr key={c.id}>
                <td>{c.fullName}</td>
                <td>{c.emailAddresses || c.phoneNumbers}</td>
                <td>{new Date(c.deletedAt).toLocaleDateString()}</td>
                <td>
                  <div className="actions" style={{ justifyContent: 'flex-end' }}>
                    <button className="icon-btn" onClick={() => handleRestore(c.id)} title="Restore">
                      <RefreshCcw size={18} />
                    </button>
                    <button className="icon-btn danger" onClick={() => handlePermanentDelete(c.id)} title="Permanent Delete">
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
