import React, { useState, useEffect } from 'react';
import api from '../apiClient';
export default function TaskDetail({ id, onAccepted }) {
  const [task,setTask]=useState(null);
  useEffect(()=>{ fetch(); },[]);
  async function fetch(){ const res = await api.get('/api/tasks'); setTask(res.data.find(t=>t._id===id)); }
  async function accept(){ const res = await api.post('/api/tasks/' + id + '/accept'); if(res.data) onAccepted(res.data); }
  if(!task) return <div>Loading...</div>;
  return (
    <div>
      <h3>{task.title} — ₹{task.budget} {task.currency}</h3>
      <p>{task.description}</p>
      <button onClick={accept}>Accept Task</button>
    </div>
  );
}
