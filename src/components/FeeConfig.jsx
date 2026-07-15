import './FeeConfig.css';

export default function FeeConfig({ totalGoal, onGoalChange, role }) {
  return (
    <div className="fee-config">
      <label>Monto Total Esperado:</label>
      <div className="fee-input-group">
        <span>$</span>
        <input
          type="number"
          className="fee-input"
          value={totalGoal}
          onChange={(e) => onGoalChange(Number(e.target.value))}
          min="0"
          step="0.01"
          disabled={role !== 'admin'}
          placeholder="0.00"
        />
      </div>
    </div>
  );
}
