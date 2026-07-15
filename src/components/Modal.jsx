import { useState, useEffect } from 'react';
import './Modal.css';

export default function Modal({ type, participant, totalGoal, participantCount, onClose, onSave }) {
  const [name, setName] = useState(participant?.name || '');
  
  // 1. MEJORA: Si es para registrar pago ("pay"), empezamos con el input vacío
  const [amount, setAmount] = useState(type === 'pay' ? '' : (participant?.amountPaid?.toString() || ''));

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      ...participant,
      name: name.trim(),
      amountPaid: Number(amount) || 0,
    });
  };

  const titles = {
    edit: '✏️ Editar participante',
    pay: '💵 Registrar pago',
  };

  // Usamos una cuota fija de 15.000 para el texto informativo si es necesario, 
  // o el cálculo dinámico redondeado a 0 decimales.
  const quotaPerPerson = 15000; 

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">{titles[type]}</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {type === 'pay' && participant && (
              <div style={{ marginBottom: 16, fontSize: 13, color: 'var(--text-muted)' }}>
                Pagado actualmente: <strong style={{ color: 'var(--text)' }}>
                  {/* 2. MEJORA: Sin decimales (,00) */}
                  ${participant.amountPaid.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                </strong>
                {' '} | Cuota por persona: <strong style={{ color: 'var(--text)' }}>
                  {/* 2. MEJORA: Mostrar cuota acordada fija de $15.000 sin decimales */}
                  ${quotaPerPerson.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                </strong>
              </div>
            )}
            <div className="form-group">
              <label>Nombre</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nombre del participante"
                autoFocus
              />
            </div>
            <div className="form-group">
              <label>{type === 'pay' ? 'Monto a agregar ($)' : 'Monto pagado ($)'}</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"       // 3. MEJORA: Marcador de posición limpio sin decimales
                min="0"
                step="1000"           // 3. MEJORA: Sube y baja de $1.000 en $1.000 (puedes cambiarlo a "1" si prefieres)
              />
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn-save">
              {type === 'pay' ? 'Registrar' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}