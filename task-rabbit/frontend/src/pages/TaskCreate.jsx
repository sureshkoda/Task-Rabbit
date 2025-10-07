import React, { useState } from 'react';
import api from '../apiClient';
export default function TaskCreate({ onCreated }) {
  const [title,setTitle]=useState(''); const [desc,setDesc]=useState(''); const [budget,setBudget]=useState('');
  async function submit(e){ e.preventDefault();
    const res = await api.post('/api/tasks', { title, description: desc, budget: Number(budget) });
    if(res.data?._id){ onCreated(res.data); }
  }
  return (
    <form onSubmit={submit} style={{ maxWidth:500 }}>
      <h2>Create Task</h2>
      <input placeholder='Title' value={title} onChange={e=>setTitle(e.target.value)} /><br/>
      <textarea placeholder='Description' value={desc} onChange={e=>setDesc(e.target.value)} /><br/>
      <input placeholder='Budget (INR)' value={budget} onChange={e=>setBudget(e.target.value)} /><br/>
      <button type='submit'>Post Task</button>
    </form>
  );
}
