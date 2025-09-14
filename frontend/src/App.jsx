import React from 'react';
import LoginForm from './components/LoginForm';
import ReporteVotantes from './components/ReporteVotantes';

export default function App(){
  const [token, setToken] = React.useState(null);
  const [role, setRole] = React.useState(null);

  if(!token) return <div className="p-6"><LoginForm onLogin={(t,u)=>{ setToken(t); setRole(u.rol); }} /></div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Sistema de Votantes</h1>
      <div>Rol: {role}</div>
      <ReporteVotantes token={token} />
    </div>
  );
}
