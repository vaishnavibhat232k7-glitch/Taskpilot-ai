'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { starterTasks } from '../lib/demo-data';
const TaskContext = createContext(null);
export function TaskProvider({children}) {
 const [tasks,setTasks] = useState([]); const [ready,setReady] = useState(false);
 useEffect(()=>{ try { const saved=localStorage.getItem('taskpilot_tasks_v1'); setTasks(saved?JSON.parse(saved):starterTasks); } catch { setTasks(starterTasks); } setReady(true); },[]);
 useEffect(()=>{ if(ready) localStorage.setItem('taskpilot_tasks_v1',JSON.stringify(tasks)); },[tasks,ready]);
 const addTask=useCallback((task)=>{const item={...task,id:crypto.randomUUID(),createdAt:new Date().toISOString()};setTasks(p=>[item,...p]);fetch('/api/tasks',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(item)}).catch(()=>{});return item;},[]);
 const updateTask=useCallback((id,updates)=>{setTasks(p=>p.map(t=>t.id===id?{...t,...updates}:t));fetch(`/api/tasks/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(updates)}).catch(()=>{});},[]);
 const deleteTask=useCallback((id)=>{setTasks(p=>p.filter(t=>t.id!==id));fetch(`/api/tasks/${id}`,{method:'DELETE'}).catch(()=>{});},[]);
 const toggleTask=useCallback((id)=>setTasks(p=>{const next=p.map(t=>t.id===id?{...t,status:t.status==='done'?'todo':'done'}:t);const changed=next.find(t=>t.id===id);if(changed)fetch(`/api/tasks/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({status:changed.status})}).catch(()=>{});return next;}),[]);
 const value=useMemo(()=>({tasks,ready,addTask,updateTask,deleteTask,toggleTask,setTasks}),[tasks,ready,addTask,updateTask,deleteTask,toggleTask]);
 return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
export function useTasks(){const value=useContext(TaskContext);if(!value)throw new Error('useTasks must be used inside TaskProvider');return value;}
