import { useState, useEffect } from 'react';
import { Merge } from 'lucide-react';
import api from '../api';

export default function Duplicates() {
  const [duplicates, setDuplicates] = useState([]);

  useEffect(() => {
    fetchDuplicates();
  }, []);

  const fetchDuplicates = async () => {
    try {
      const res = await api.get('');
      const contacts = res.data;
      
      // Simple logic to find duplicates by email or phone
      const groups = {};
      contacts.forEach(c => {
        if (c.emailAddresses) {
          if (!groups[c.emailAddresses]) groups[c.emailAddresses] = [];
          groups[c.emailAddresses].push(c);
        } else if (c.phoneNumbers) {
          if (!groups[c.phoneNumbers]) groups[c.phoneNumbers] = [];
          groups[c.phoneNumbers].push(c);
        }
      });

      const duplicateGroups = Object.values(groups).filter(group => group.length > 1);
      setDuplicates(duplicateGroups);
    } catch (err) {
      console.error(err);
    }
  };

  const handleMerge = async (group) => {
    const primary = group[0];
    const toDelete = group.slice(1);

    try {
      // Logic to merge fields into primary could go here (keeping it simple for hackathon)
      // Delete others permanently
      for (const c of toDelete) {
        await api.delete(`/${c.id}/permanent`);
      }
      fetchDuplicates();
      alert("Merged successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '24px', color: 'var(--primary)' }}>Merge & Fix</h2>
      <p style={{ marginBottom: '24px', color: 'var(--text-muted)' }}>
        We found the following possible duplicate contacts based on matching emails or phone numbers.
      </p>

      {duplicates.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px', color: 'var(--text-muted)' }}>
          <p>No duplicates found.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {duplicates.map((group, idx) => (
            <div key={idx} className="form-card" style={{ padding: '24px', maxWidth: '100%' }}>
              <h4 style={{ marginBottom: '16px' }}>Potential Match ({group.length} contacts)</h4>
              <div style={{ display: 'flex', gap: '24px', overflowX: 'auto', marginBottom: '24px' }}>
                {group.map(c => (
                  <div key={c.id} style={{ padding: '16px', border: '1px solid var(--border-color)', borderRadius: '8px', minWidth: '200px' }}>
                    <div style={{ fontWeight: '600' }}>{c.fullName}</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{c.emailAddresses || c.phoneNumbers}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn btn-primary" onClick={() => handleMerge(group)}>
                  <Merge size={18} /> Merge All
                </button>
                <button className="btn btn-outline" onClick={() => {
                  const newDups = [...duplicates];
                  newDups.splice(idx, 1);
                  setDuplicates(newDups);
                }}>
                  Ignore
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
