import { useState } from 'react';
import './ParticipantForm.css';

export default function ParticipantForm({ onAdd }) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed, Number(amount) || 0);
    setName('');
    setAmount('');
  };

  return (
    <form className="participant-form" onSubmit={handleSubmit}>
      <div className="form-title">➕ Agregar participante</div>
      <div className="form-row">
        <div className="form-group">
          <label>Nombre</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Juan Pérez"
            autoFocus
          />
        </div>
        <div className="form-group amount">
          <label>Monto pagado ($)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            min="0"
            step="0.01"
          />
        </div>
        <button type="submit" className="btn-add" disabled={!name.trim()}>
          Agregar
        </button>
      </div>
    </form>
  );
}
