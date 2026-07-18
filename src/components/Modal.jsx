import { useState, useEffect } from 'react';
import './Modal.css';

export default function Modal({ type, participant, totalGoal, participantCount, onClose, onSave }) {
  const [name, setName] = useState(participant?.name || '');
  
  // 1. MEJORA: Si es para registrar pago ("pay"), empezamos con el input vacío
  const [amount, setAmount] = useState(type === 'pay' ? '' : (participant?.amountPaid?.toString() || ''));

  // 🔑 NUEVO ESTADO: Cuenta de destino donde el Admin recibe el dinero (por defecto BancoEstado)
  const [paymentMethod, setPaymentMethod] = useState('banco-estado');

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    // 🧹 Limpiador Inteligente: Borra cualquier paréntesis de método anterior para que no se dupliquen
    let finalName = name.trim().replace(/\s*\([^)]+\)$/g, '');

    // 🏷️ Mapeo de nombres para reflejar dónde se guardó el dinero
    const labels = {
      'banco-estado': 'BancoEstado',
      'banco-chile': 'Banco de Chile',
      'mercado-pago': 'Mercado Pago',
      'efectivo': 'Efectivo'
    };

    // Le pegamos la cuenta de destino al final del nombre
    finalName += ` (${labels[paymentMethod]})`;

    onSave({
      ...participant,
      name: finalName,
      amountPaid: Number(amount) || 0,
    });
  };

  const titles = {
    edit: '✏️ Editar participante',
    pay: '💵 Registrar pago',
  };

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
                  ${participant.amountPaid.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                </strong>
                {' '} | Cuota por persona: <strong style={{ color: 'var(--text)' }}>
                  ${quotaPerPerson.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                </strong>
              </div>
            )}
            
            <div className="form-group">
              <label>Nombre del participante</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nombre del participante"
                autoFocus
              />
            </div>

            {/* 🏦 SECTOR DE ADMINISTRACIÓN: Dónde se recibe la plata */}
            <div className="form-group">
              <label>¿Dónde se recibió el dinero? (Destino)</label>
              <select 
                value={paymentMethod} 
                onChange={(e) => setPaymentMethod(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '6px',
                  border: '1px solid var(--border, #ccc)',
                  backgroundColor: 'var(--bg-input, #fff)',
                  color: 'var(--text, #000)',
                  fontSize: '14px',
                  marginTop: '4px',
                  outline: 'none'
                }}
              >
                <option value="banco-estado">💳 Recibido en BancoEstado</option>
                <option value="mercado-pago">📱 Recibido en Mercado Pago</option>
                <option value="banco-chile">🏦 Recibido en Banco de Chile</option>
                <option value="efectivo">💵 Recibido en Efectivo (Caja)</option>
              </select>
            </div>

            <div className="form-group">
              <label>{type === 'pay' ? 'Monto a agregar ($)' : 'Monto pagado ($)'}</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                min="0"
                step="1000"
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