import React, { useState } from 'react';
import api from '../apiClient';
export default function Login({ onLogin }) {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  async function submit(e){ e.preventDefault();
    const res = await api.post('/api/auth/login', { email, password });
    if(res.data?.user){ onLogin(res.data.user); }
  }
  return (
    <form onSubmit={submit} style={{ maxWidth:400 }}>
      <h2>Login</h2>
      <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button type='submit'>Login</button>
    </form>
  );
}
