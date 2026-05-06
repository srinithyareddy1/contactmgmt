import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Users, Star, Trash2, Settings, UserPlus, Copy } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import ContactForm from './pages/ContactForm';
import Trash from './pages/Trash';
import Duplicates from './pages/Duplicates';

function App() {
  return (
    <Router>
      <div className="app-container">
        <aside className="sidebar">
          <div className="sidebar-title">
            <Users size={28} />
            Contacts
          </div>
          <NavLink to="/" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} end>
            <Users size={20} /> All Contacts
          </NavLink>
          <NavLink to="/favorites" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            <Star size={20} /> Favorites
          </NavLink>
          <NavLink to="/duplicates" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            <Copy size={20} /> Merge & Fix
          </NavLink>
          <div style={{ margin: '16px 0', borderTop: '1px solid var(--border-color)' }}></div>
          <NavLink to="/trash" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            <Trash2 size={20} /> Trash
          </NavLink>
        </aside>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/favorites" element={<Dashboard filter="favorites" />} />
            <Route path="/duplicates" element={<Duplicates />} />
            <Route path="/trash" element={<Trash />} />
            <Route path="/new" element={<ContactForm />} />
            <Route path="/edit/:id" element={<ContactForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
