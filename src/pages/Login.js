import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const inp = { width:'100%', background:'#2A221C', border:'0.5px solid rgba(201,168,76,0.2)',
  padding:'0.9rem 1.2rem', fontSize:'0.9rem', color:'#F7F2E8', fontFamily:'Jost,sans-serif',
  outline:'none', marginBottom:'1rem', display:'block' };

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm]       = useState({ name:'', email:'', password:'' });
  const [error, setError]     = useState('');
  const { login, register }   = useAuth();
  const navigate              = useNavigate();

  const handleSubmit = async () => {
    setError('');
    try {
      if (isLogin) await login(form.email, form.password);
      else         await register(form.name, form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div style={{paddingTop:'80px', minHeight:'100vh', background:'#0D0A08',
      display:'flex', alignItems:'center', justifyContent:'center'}}>
      <div style={{background:'#171210', border:'1px solid rgba(201,168,76,0.15)',
        padding:'3rem', width:'100%', maxWidth:'420px'}}>
        <h1 style={{fontFamily:'Cormorant Garamond,serif', fontSize:'2.2rem', fontWeight:300,
          color:'#F7F2E8', marginBottom:'2rem', textAlign:'center'}}>
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h1>
        {!isLogin && <input style={inp} placeholder="Full Name" value={form.name}
          onChange={e => setForm({...form, name:e.target.value})}/>}
        <input style={inp} type="email" placeholder="Email Address" value={form.email}
          onChange={e => setForm({...form, email:e.target.value})}/>
        <input style={inp} type="password" placeholder="Password" value={form.password}
          onChange={e => setForm({...form, password:e.target.value})}
          onKeyDown={e => e.key==='Enter' && handleSubmit()}/>
        {error && <div style={{color:'#B03A3A', fontSize:'0.8rem', marginBottom:'1rem'}}>{error}</div>}
        <button className="btn-gold" style={{width:'100%'}} onClick={handleSubmit}>
          {isLogin ? 'Sign In' : 'Create Account'}
        </button>
        <div style={{textAlign:'center', marginTop:'1.5rem', fontSize:'0.8rem', color:'#9A8A78'}}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span style={{color:'#C9A84C', cursor:'pointer'}} onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Register' : 'Sign In'}
          </span>
        </div>
      </div>
    </div>
  );
}
