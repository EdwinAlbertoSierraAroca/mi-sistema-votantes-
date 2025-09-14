import React, { useState } from 'react';

export default function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handle(e){
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if(data.ok){
        onLogin(data.token, data.user);
      } else {
        alert(data.error || 'Error');
      }
    } catch (err){ alert(err.message); }
  }

  return (
    <form onSubmit={handle} style={{maxWidth:400}}>
      <h2>Iniciar sesión</h2>
      <div><label>Email</label><input value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%'}}/></div>
      <div><label>Contraseña</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%'}}/></div>
      <button style={{marginTop:10}}>Ingresar</button>
    </form>
  );
}
