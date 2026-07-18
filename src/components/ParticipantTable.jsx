import './ParticipantTable.css';

function getStatus(amountPaid, share) {
  if (amountPaid >= share && share > 0) return 'paid';
  if (amountPaid > 0) return 'partial';
  return 'pending';
}

function getStatusLabel(status) {
  if (status === 'paid') return 'Pagado';
  if (status === 'partial') return 'Parcial';
  return 'Pendiente';
}

export default function ParticipantTable({ participants, totalGoal, role, onEdit, onDelete, onPay }) {
  // 1. CORRECCIÓN DECIMALES: Cambiado de 2 a 0 para quitar el ",00"
  const fmt = (n) => '$' + n.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

  // 2. CORRECCIÓN LÓGICA: Si acordaron un monto fijo por persona (ej: $15.000)
  const quotaPerPerson = 15000; 

  return (
    <div className="table-section">
      <div className="table-header">
        <div className="table-title">
          👥 Participantes
          <span className="table-count">{participants.length}</span>
        </div>
      </div>
      {participants.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <div className="empty-state-text">No hay participantes registrados</div>
        </div>
      ) : (
        /* 📱 SOLUCIÓN RESPONSIVE: Agregamos este contenedor envolvente */
        <div className="table-responsive" style={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table className="participant-table" style={{ minWidth: '600px', width: '100%' }}>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Monto Pagado</th>
                <th>Progreso</th>
                <th>Estado</th>
                {role === 'admin' && <th>Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {participants.map((p) => {
                // Calculamos el progreso usando la cuota individual fija de 15.000
                const pct = quotaPerPerson > 0 ? Math.min(100, (p.amountPaid / quotaPerPerson) * 100) : 0;
                const status = getStatus(p.amountPaid, quotaPerPerson);
                
                return (
                  <tr key={p.id}>
                    <td><span className="p-name">{p.name}</span></td>
                    <td><span className="p-amount">{fmt(p.amountPaid)}</span></td>
                    <td className="p-progress-cell">
                      <div className="p-mini-bar-track">
                        <div
                          className={`p-mini-bar-fill ${status}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="p-pct">{pct.toFixed(0)}%</span>
                    </td>
                    <td>
                      <span className={`p-status ${status}`}>{getStatusLabel(status)}</span>
                    </td>
                    {role === 'admin' && (
                      <td>
                        <div className="actions-cell">
                          <button
                            className="btn-icon"
                            onClick={() => onPay(p)}
                            title="Registrar pago"
                          >
                            💵
                          </button>
                          <button
                            className="btn-icon"
                            onClick={() => onEdit(p)}
                            title="Editar"
                          >
                            ✏️
                          </button>
                          <button
                            className="btn-icon danger"
                            onClick={() => onDelete(p.id)}
                            title="Borrar"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}