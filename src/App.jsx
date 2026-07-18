import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import FeeConfig from './components/FeeConfig';
import FinancialSummary from './components/FinancialSummary';
import PersonalProgress from './components/PersonalProgress';
import ParticipantForm from './components/ParticipantForm';
import ParticipantTable from './components/ParticipantTable';
import Modal from './components/Modal';
import './styles/themes.css';
import './App.css';

// ✅ URL directa de Render (sin depender de variables de entorno)
const API = 'https://cuentas-claras-backend-f4n2.onrender.com/api/project';

function loadLocal(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v !== null ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [theme, setTheme] = useState(() => loadLocal('cc_theme', 'purple'));
  
  // 🔑 Modificado: Al iniciar la app, forzamos que el rol sea 'user' para limpiar sesiones viejas.
  const [role, setRole] = useState('user');
  const [totalGoal, setTotalGoal] = useState(50000);
  const [participants, setParticipants] = useState([]);
  const [modal, setModal] = useState(null);
  const [loading, setLoading] = useState(true);

  // Función para proteger el switch de Admin
  const handleRoleChange = (newRole) => {
    if (newRole === 'admin') {
      // Abre una pequeña ventana flotante en el navegador pidiendo la clave
      const password = prompt('Introduce la contraseña de Administrador:');
      
      if (password === 'admin123') { // 🔑 ¡Aquí puedes cambiar "admin123" por la clave que tú quieras!
        setRole('admin');
        alert('¡Acceso concedido! Bienvenido, Administrador. 🔓');
      } else {
        alert('Contraseña incorrecta ❌ Acceso denegado.');
        setRole('user'); // Forzamos que se mantenga como visitante si falla
      }
    } else {
      // Si apagan el switch, los volvemos "user" sin pedir contraseña
      setRole('user');
    }
  };

  // Funciones para el manejo de modales (Editar y Pagar)
  const openEdit = (participant) => {
    setModal({ type: 'edit', participant });
  };

  const openPay = (participant) => {
    setModal({ type: 'pay', participant });
  };

  // 1. DETECTAR EL GRUPO DESDE LA BARRA DE DIRECCIONES
  const queryParams = new URLSearchParams(window.location.search);
  const grupoCodigo = queryParams.get('grupo') || 'grupo-a';

  // Cargar proyecto del backend usando el código del grupo
  const fetchProject = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API}/${grupoCodigo}`);
      
      if (!res.ok) {
        throw new Error(`Error en el servidor: ${res.status}`);
      }

      const data = await res.json();
      
      if (data) {
        setTotalGoal(data.totalGoal ?? 50000);
        
        if (Array.isArray(data.participants)) {
          setParticipants(data.participants.map((p) => ({ 
            id: p._id, 
            name: p.name, 
            amountPaid: p.amountPaid 
          })));
        } else {
          setParticipants([]);
        }
      }
    } catch (err) {
      console.error('Error al cargar proyecto:', err);
      setTotalGoal(50000);
      setParticipants([]);
    } finally {
      setLoading(false);
    }
  }, [grupoCodigo]);

  useEffect(() => { 
    fetchProject(); 
  }, [fetchProject]);

  // Tema y rol en localStorage (preferencias UI)
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('cc_theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => { 
    localStorage.setItem('cc_role', JSON.stringify(role)); 
  }, [role]);

  // Guardar meta total en backend
  const handleGoalChange = async (newGoal) => {
    setTotalGoal(newGoal);
    try {
      await fetch(`${API}/${grupoCodigo}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ totalGoal: newGoal }),
      });
    } catch (err) {
      console.error('Error al guardar meta:', err);
    }
  };

  // Agregar participante
  const addParticipant = async (name, amountPaid) => {
    try {
      const res = await fetch(`${API}/${grupoCodigo}/participants`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, amountPaid }),
      });
      if (!res.ok) throw new Error("Error al agregar participante");
      
      const data = await res.json();
      if (data && Array.isArray(data.participants)) {
        setParticipants(data.participants.map((p) => ({ id: p._id, name: p.name, amountPaid: p.amountPaid })));
      }
    } catch (err) {
      console.error('Error al agregar participante:', err);
    }
  };

  // Borrar participante
  const deleteParticipant = async (id) => {
    try {
      const res = await fetch(`${API}/${grupoCodigo}/participants/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error("Error al borrar participante");

      const data = await res.json();
      if (data && Array.isArray(data.participants)) {
        setParticipants(data.participants.map((p) => ({ id: p._id, name: p.name, amountPaid: p.amountPaid })));
      }
    } catch (err) {
      console.error('Error al borrar participante:', err);
    }
  };

  // Guardar cambios del modal (Editar / Registrar pago)
  const handleModalSave = async (updated) => {
    try {
      const currentParticipant = participants.find(p => p.id === updated.id);
      const currentAmount = currentParticipant ? currentParticipant.amountPaid : 0;

      let finalAmount = updated.amountPaid;
      if (modal?.type === 'pay') {
        finalAmount = Number(currentAmount) + Number(updated.amountPaid);
      }

      const res = await fetch(`${API}/${grupoCodigo}/participants/${updated.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: updated.name, amountPaid: finalAmount }),
      });
      if (!res.ok) throw new Error("Error al guardar participante");

      const data = await res.json();
      if (data && Array.isArray(data.participants)) {
        setParticipants(data.participants.map((p) => ({ id: p._id, name: p.name, amountPaid: p.amountPaid })));
      }
    } catch (err) {
      console.error('Error al guardar participante:', err);
    }
    setModal(null);
  };

  if (loading) {
    return (
      <div className="app-container" style={{ textAlign: 'center', paddingTop: '120px', color: 'var(--text-muted)' }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>⏳</div>
        <div>Conectando con el servidor...</div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Header
        theme={theme}
        onThemeChange={setTheme}
        role={role}
        onRoleChange={handleRoleChange}
      />
      <FeeConfig
        totalGoal={totalGoal}
        onGoalChange={handleGoalChange}
        role={role}
      />
      <FinancialSummary totalGoal={totalGoal} participants={participants} />
      <PersonalProgress totalGoal={totalGoal} participants={participants} />
      {role === 'admin' && (
        <ParticipantForm onAdd={addParticipant} />
      )}
      <ParticipantTable
        participants={participants}
        totalGoal={totalGoal}
        role={role}
        onEdit={openEdit}
        onDelete={deleteParticipant}
        onPay={openPay}
      />
      {modal && (
        <Modal
          type={modal.type}
          participant={modal.participant}
          totalGoal={totalGoal}
          participantCount={participants.length}
          onClose={() => setModal(null)}
          onSave={handleModalSave}
        />
      )}

      {/* ⚠️ Botón flotante para reportar problemas por WhatsApp */}
      <a 
        href={`https://wa.me/TU_NUMERO_AQUI?text=${encodeURIComponent(
          `⚠️ *REPORTE DE PROBLEMA - CUENTAS CLARAS*\n\n` +
          `• *Grupo:* ${grupoCodigo}\n` +
          `• *Rol actual:* ${role}\n` +
          `• *Navegador:* ${navigator.userAgent.slice(0, 60)}...\n\n` +
          `*Descripción del problema:* (Por favor, escribe aquí abajo qué falló o qué error viste)\n- `
        )}`} 
        target="_blank" 
        rel="noopener noreferrer"
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          backgroundColor: '#d9534f', // Color rojo de alerta/error
          color: 'white',
          padding: '12px 18px',
          borderRadius: '50px',
          textDecoration: 'none',
          boxShadow: '0px 4px 10px rgba(0,0,0,0.2)',
          fontSize: '14px',
          fontWeight: 'bold',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}
      >
        ⚠️ Reportar un problema
      </a>
    </div>
  );
}

export default App;