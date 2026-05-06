import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function AdminPanel() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/admin-panel/').then(r => setData(r.data));
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.logo}>VAULT <span style={{ color: '#f87171' }}>// ADMIN</span></span>
        <button style={styles.back} onClick={() => navigate('/dashboard')}>← BACK</button>
      </div>
      <div style={styles.body}>
        <h2 style={styles.title}>⬡ ADMIN CONTROL PANEL</h2>
        {data && (
          <>
            <p style={styles.msg}>{data.message}</p>
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>ALL USERS</h3>
              {data.users?.map(u => (
                <div key={u.id} style={styles.userRow}>
                  <span style={styles.userName}>{u.username}</span>
                  <span style={{ ...styles.roleBadge, color: u.is_staff ? '#f87171' : '#4ade80' }}>
                    {u.is_staff ? 'ADMIN' : 'USER'}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', background: '#0a0a0f', color: '#e0e0ff', fontFamily: "'Courier New', monospace" },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.2rem 2rem', borderBottom: '1px solid #1e1e2e', background: '#0d0d14' },
  logo: { color: '#6366f1', letterSpacing: '0.4em', fontSize: '1.1rem' },
  back: { background: 'transparent', border: '1px solid #2a2a3a', color: '#666', padding: '0.4rem 1rem', cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.75rem' },
  body: { maxWidth: '720px', margin: '3rem auto', padding: '0 2rem' },
  title: { color: '#f87171', fontSize: '1.2rem', letterSpacing: '0.1em', marginBottom: '1.5rem' },
  msg: { color: '#555', fontSize: '0.8rem', marginBottom: '2rem' },
  section: { background: '#111118', border: '1px solid #1e1e2e', padding: '1.5rem' },
  sectionTitle: { color: '#f87171', fontSize: '0.75rem', letterSpacing: '0.15em', marginBottom: '1rem' },
  userRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.7rem 0', borderBottom: '1px solid #1a1a2a' },
  userName: { color: '#a5b4fc', fontSize: '0.9rem' },
  roleBadge: { fontSize: '0.7rem', letterSpacing: '0.1em' },
};