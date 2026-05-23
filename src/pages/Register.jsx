import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import styles from './Auth.module.css';

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'', phone:'' });
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await register(form);
      loginUser(data.token, data.user);
      toast.success('Account created!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  const f = (k) => (e) => setForm({...form,[k]:e.target.value});

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Create Account</h1>
        <p className={styles.sub}>Join Azhar's exclusive clientele</p>
        <form onSubmit={handleSubmit} className={styles.form}>
          {[['name','Full Name','text'],['email','Email Address','email'],['phone','Phone (optional)','tel'],['password','Password','password']].map(([k,ph,t])=>(
            <div key={k}>
              <label className={styles.label}>{ph}</label>
              <input type={t} className={styles.input} value={form[k]} onChange={f(k)} required={k!=='phone'} placeholder={ph}/>
            </div>
          ))}
          <button type="submit" className="btn-gold" style={{width:'100%',marginTop:'1rem'}} disabled={loading}>
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>
        <p className={styles.switch}>Already have an account? <Link to="/login" style={{color:'var(--gold)'}}>Sign In</Link></p>
      </div>
    </div>
  );
}
