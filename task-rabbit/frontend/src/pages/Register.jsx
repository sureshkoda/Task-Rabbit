import React, { useState } from 'react';
import api from '../apiClient';
export default function Register({ onRegister }) {
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  async function submit(e){ e.preventDefault();
    const res = await api.post('/api/auth/register', { name, email, password });
    if(res.data?.user){ onRegister(res.data.user); }
  }
  return (
    <form onSubmit={submit} style={{ maxWidth:400 }}>
      <h2>Register</h2>
      <input placeholder='name' value={name} onChange={e=>setName(e.target.value)} /><br/>
      <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button type='submit'>Register</button>
    </form>
  );
}
