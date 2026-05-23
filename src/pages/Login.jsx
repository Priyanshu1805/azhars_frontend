import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import styles from './Auth.module.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(form);
      loginUser(data.token, data.user);
      toast.success(`Welcome back, ${data.user.name}!`);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Sign In</h1>
        <p className={styles.sub}>Welcome back to Azhar's Oriental Rugs</p>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>Email</label>
          <input type="email" className={styles.input} value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required placeholder="your@email.com"/>
          <label className={styles.label}>Password</label>
          <input type="password" className={styles.input} value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required placeholder="••••••••"/>
          <button type="submit" className="btn-gold" style={{width:'100%',marginTop:'1rem'}} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className={styles.switch}>Don't have an account? <Link to="/register" style={{color:'var(--gold)'}}>Register</Link></p>
      </div>
    </div>
  );
}
