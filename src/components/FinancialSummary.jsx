import './FinancialSummary.css';

export default function FinancialSummary({ totalGoal, participants }) {
  const totalCollected = participants.reduce((sum, p) => sum + p.amountPaid, 0);
  const totalPending = totalGoal - totalCollected;
  const perPerson = participants.length > 0 ? totalGoal / participants.length : 0;

  const fmt = (n) => '$' + n.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

  return (
    <div className="summary-grid">
      <div className="summary-card">
        <div className="summary-icon">🎯</div>
        <div className="summary-label">Meta Total</div>
        <div className="summary-value expected">{fmt(totalGoal)}</div>
        <div className="summary-sub">
          {participants.length > 0
            ? `Cada participante debe aportar: ${fmt(perPerson)}`
            : 'Sin participantes aún'}
        </div>
      </div>
      <div className="summary-card">
        <div className="summary-icon">✅</div>
        <div className="summary-label">Recolectado</div>
        <div className="summary-value collected">{fmt(totalCollected)}</div>
        <div className="summary-sub">{totalGoal > 0 ? Math.round((totalCollected / totalGoal) * 100) : 0}% completado</div>
      </div>
      <div className="summary-card">
        <div className="summary-icon">⏳</div>
        <div className="summary-label">Pendiente</div>
        <div className="summary-value pending">{fmt(Math.max(0, totalPending))}</div>
        <div className="summary-sub">{totalPending > 0 ? `${participants.filter(p => p.amountPaid < perPerson).length} con saldo` : '¡Todo pagado!'}</div>
      </div>
    </div>
  );
}
