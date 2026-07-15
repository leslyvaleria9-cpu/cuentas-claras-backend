import './PersonalProgress.css';

export default function PersonalProgress({ totalGoal, participants }) {
  const totalCollected = participants.reduce((sum, p) => sum + p.amountPaid, 0);
  const pct = totalGoal > 0 ? Math.min(100, (totalCollected / totalGoal) * 100) : 0;
  const isComplete = pct >= 100;

  const fmt = (n) => '$' + n.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

  return (
    <div className="progress-section">
      <div className="coin-wrapper">
        <div className={`coin ${isComplete ? 'complete' : ''}`}>
          {isComplete ? '🏆' : '🪙'}
        </div>
      </div>
      <div className="progress-info">
        <div className="progress-header">
          <span className="progress-title">Progreso del grupo</span>
          <span className="progress-percentage">{pct.toFixed(1)}%</span>
        </div>
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="progress-detail">
          <span>Recolectado: {fmt(totalCollected)}</span>
          <span>Meta: {fmt(totalGoal)}</span>
        </div>
      </div>
    </div>
  );
}
