import React, { useState, useEffect } from 'react';
import api from './apiClient';
import Login from './pages/Login';
import Register from './pages/Register';
import TaskCreate from './pages/TaskCreate';
import TaskDetail from './pages/TaskDetail';
import ChatRoom from './pages/ChatRoom';

function App(){
  const [user,setUser]=useState(null);
  const [tasks,setTasks]=useState([]);
  const [view,setView]=useState('list');
  const [selectedTask,setSelectedTask]=useState(null);

  useEffect(()=>{ fetchMe(); fetchTasks(); },[]);

  async function fetchMe(){
    try { const res = await api.get('/api/auth/me'); setUser(res.data.user); } catch(e){ setUser(null); }
  }
  async function fetchTasks(){ try { const res = await api.get('/api/tasks'); setTasks(res.data); } catch(e){ setTasks([]); } }

  async function logout(){ await api.post('/api/auth/logout'); setUser(null); }

  return (
    <div style={{ maxWidth:900, margin:'20px auto', fontFamily:'sans-serif' }}>
      <header style={{ display:'flex', justifyContent:'space-between' }}>
        <h1>Task Rabbit</h1>
        <div>
          {user ? <span>Hi {user.name} ({user.userId}) <button onClick={logout}>Logout</button></span> : <span><button onClick={()=>setView('login')}>Login</button> <button onClick={()=>setView('register')}>Register</button></span>}
        </div>
      </header>

      {view === 'login' && <Login onLogin={(u)=>{ setUser(u); setView('list'); fetchTasks(); }} />}
      {view === 'register' && <Register onRegister={(u)=>{ setUser(u); setView('list'); fetchTasks(); }} />}

      {view === 'create' && <TaskCreate onCreated={(t)=>{ setView('list'); fetchTasks(); }} />}

      {view === 'detail' && selectedTask && <TaskDetail id={selectedTask} onAccepted={(t)=>{ setView('chat'); setSelectedTask(t._id); fetchTasks(); }} />}

      {view === 'chat' && selectedTask && <ChatRoom taskId={selectedTask} user={user} />}

      {view === 'list' && <>
        <div style={{ marginTop:12 }}>
          <button onClick={()=>setView('create')}>Create Task</button>
        </div>
        <div style={{ marginTop:12 }}>
          <TaskList tasks={tasks} onOpen={id=>{ setSelectedTask(id); setView('detail'); }} />
        </div>
      </>}
    </div>
  );
}

function TaskList({tasks, onOpen}){ if(!tasks.length) return <p>No open tasks</p>;
  return tasks.map(t=>(
    <div key={t._id} style={{ border:'1px solid #ddd', padding:12, marginBottom:8 }}>
      <h3>{t.title} — ₹{t.budget} {t.currency}</h3>
      <p>{t.description}</p>
      <small>Posted by: {t.poster?.name} ({t.poster?.userId})</small><br/>
      <button onClick={()=>onOpen(t._id)}>View / Accept</button>
    </div>
  ));
}

export default App;
