import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/login/', form);
      localStorage.setItem('access', res.data.access);
      localStorage.setItem('refresh', res.data.refresh);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch {
      setError('Invalid username or password.');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>VAULT</h1>
        <p style={styles.subtitle}>Role-Based Access Control System</p>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            style={styles.input}
            placeholder="Username"
            value={form.username}
            onChange={e => setForm({ ...form, username: e.target.value })}
          />
          <input
            style={styles.input}
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
          {error && <p style={styles.error}>{error}</p>}
          <button style={styles.button} type="submit">ENTER</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#0a0a0f',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: "'Courier New', monospace",
  },
  card: {
    background: '#111118',
    border: '1px solid #2a2a3a',
    padding: '3rem',
    width: '360px',
    boxShadow: '0 0 60px rgba(99,102,241,0.1)',
  },
  title: {
    color: '#6366f1',
    fontSize: '2.5rem',
    letterSpacing: '0.4em',
    margin: 0,
    textAlign: 'center',
  },
  subtitle: {
    color: '#555',
    fontSize: '0.7rem',
    textAlign: 'center',
    letterSpacing: '0.15em',
    marginBottom: '2rem',
    textTransform: 'uppercase',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  input: {
    background: '#0d0d14',
    border: '1px solid #2a2a3a',
    color: '#e0e0ff',
    padding: '0.85rem 1rem',
    fontSize: '0.9rem',
    fontFamily: 'inherit',
    outline: 'none',
  },
  button: {
    background: '#6366f1',
    color: '#fff',
    border: 'none',
    padding: '0.9rem',
    fontSize: '0.85rem',
    letterSpacing: '0.2em',
    cursor: 'pointer',
    fontFamily: 'inherit',
    marginTop: '0.5rem',
  },
  error: { color: '#f87171', fontSize: '0.8rem', margin: 0 },
};