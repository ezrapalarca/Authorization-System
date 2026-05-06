import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [adminError, setAdminError] = useState('');
  const [adminData, setAdminData] = useState(null);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    api.get('/dashboard/').then(r => setData(r.data));
  }, []);

  const tryAdmin = async () => {
    setAdminError('');
    setAdminData(null);
    try {
      const res = await api.get('/admin-panel/');
      setAdminData(res.data);
    } catch (e) {
      setAdminError(`[${e.response?.status}] ${e.response?.data?.detail || 'Forbidden'}`);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.logo}>VAULT</span>
        <div style={styles.headerRight}>
          <span style={styles.badge}>{user.is_staff ? '⬡ ADMIN' : '◯ USER'}</span>
          <button style={styles.logoutBtn} onClick={logout}>LOGOUT</button>
        </div>
      </div>

      <div style={styles.body}>
        <h2 style={styles.welcome}>Hello, {user.username}</h2>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>▸ USER DASHBOARD <span style={styles.tag}>authenticated</span></h3>
          {data && <pre style={styles.pre}>{JSON.stringify(data, null, 2)}</pre>}
        </div>

        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>▸ ADMIN PANEL <span style={styles.tag}>admin only</span></h3>
          <button style={styles.button} onClick={tryAdmin}>ATTEMPT ACCESS</button>
          {adminError && <pre style={{ ...styles.pre, borderColor: '#f87171', color: '#f87171' }}>{adminError}</pre>}
          {adminData && <pre style={{ ...styles.pre, borderColor: '#4ade80', color: '#4ade80' }}>{JSON.stringify(adminData, null, 2)}</pre>}
        </div>

        {user.is_staff && (
          <button style={{ ...styles.button, background: '#6366f1', marginTop: '1rem' }}
            onClick={() => navigate('/admin')}>
            GO TO ADMIN PANEL →
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', background: '#0a0a0f', color: '#e0e0ff', fontFamily: "'Courier New', monospace" },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.2rem 2rem', borderBottom: '1px solid #1e1e2e', background: '#0d0d14' },
  logo: { color: '#6366f1', letterSpacing: '0.4em', fontSize: '1.1rem' },
  headerRight: { display: 'flex', alignItems: 'center', gap: '1.5rem' },
  badge: { color: '#a5b4fc', fontSize: '0.75rem', letterSpacing: '0.1em' },
  logoutBtn: { background: 'transparent', border: '1px solid #2a2a3a', color: '#666', padding: '0.4rem 1rem', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.75rem' },
  body: { maxWidth: '720px', margin: '3rem auto', padding: '0 2rem' },
  welcome: { color: '#a5b4fc', fontSize: '1.4rem', letterSpacing: '0.05em', marginBottom: '2.5rem' },
  section: { marginBottom: '2rem', background: '#111118', border: '1px solid #1e1e2e', padding: '1.5rem' },
  sectionTitle: { color: '#6366f1', fontSize: '0.8rem', letterSpacing: '0.15em', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' },
  tag: { color: '#555', fontSize: '0.7rem', border: '1px solid #2a2a3a', padding: '0.1rem 0.5rem' },
  pre: { background: '#0d0d14', border: '1px solid #2a2a3a', padding: '1rem', fontSize: '0.8rem', color: '#a5b4fc', overflowX: 'auto', margin: '1rem 0 0' },
  button: { background: '#1a1a2e', border: '1px solid #3a3a5a', color: '#a5b4fc', padding: '0.6rem 1.5rem', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.8rem', letterSpacing: '0.1em' },
};