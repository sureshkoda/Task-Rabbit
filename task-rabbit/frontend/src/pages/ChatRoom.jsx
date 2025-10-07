import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import api from '../apiClient';
const socket = io(); // same-origin
export default function ChatRoom({ taskId, user }) {
  const [msgs,setMsgs]=useState([]); const [text,setText]=useState('');
  useEffect(()=>{ 
    socket.emit('join-task', taskId);
    socket.on('task-message', m => setMsgs(prev=>[...prev, m]));
    return ()=>{ socket.off('task-message'); }
  },[taskId]);
  async function send(){ 
    if(!text) return;
    socket.emit('task-message', { taskId, message: text, from: user?._id || 'anon' });
    setText('');
  }
  return (
    <div>
      <h4>Chat for task {taskId}</h4>
      <div style={{ border:'1px solid #ddd', minHeight: 120, padding:8 }}>
        {msgs.map((m,i)=> <div key={i}><b>{m.from}:</b> {m.message}</div>)}
      </div>
      <input value={text} onChange={e=>setText(e.target.value)} placeholder='Message' />
      <button onClick={send}>Send</button>
    </div>
  );
}
