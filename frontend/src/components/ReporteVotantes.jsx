import React, { useEffect, useState } from 'react';

export default function ReporteVotantes({ token }) {
  const [rows, setRows] = useState([]);

  useEffect(()=>{
    async function load(){
      const res = await fetch('/api/reports/votantes', { headers: { Authorization: 'Bearer ' + token }});
      const data = await res.json();
      if(data.ok) setRows(data.rows || []);
      else alert(data.error || 'Error al cargar reporte');
    }
    load();
  }, [token]);

  return (
    <div>
      <h2 className="text-xl font-bold mb-3">Reporte de Votantes</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Cédula</th><th>Nombres</th><th>Apellidos</th><th>Edad</th><th>Departamento</th><th>Municipio</th><th>Puesto</th><th>Dirección</th><th>Mesa</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r,i)=>(
            <tr key={i}>
              <td>{r.cedula}</td>
              <td>{r.nombres}</td>
              <td>{r.apellidos}</td>
              <td>{r.edad}</td>
              <td>{r.departamento}</td>
              <td>{r.municipio}</td>
              <td>{r.puesto}</td>
              <td>{r.direccion}</td>
              <td>{r.mesa}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
