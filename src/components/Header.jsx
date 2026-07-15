import './Header.css';

const THEMES = [
  { id: 'purple', emoji: '🔮', label: 'Morado' },
  { id: 'executive', emoji: '💼', label: 'Ejecutivo' },
  { id: 'minimalist', emoji: '⬜', label: 'Minimalista' },
  { id: 'dark', emoji: '🌙', label: 'Oscuro' },
];

export default function Header({ theme, onThemeChange, role, onRoleChange }) {
  return (
    <header className="header">
      <div className="header-left">
        <span className="header-logo">💰</span>
        <div>
          <h1 className="header-title">Cuentas Claras</h1>
          <p className="header-subtitle">Transparencia financiera grupal</p>
        </div>
      </div>
      <div className="header-right">
        <div className="theme-selector">
          {THEMES.map((t) => (
            <button
              key={t.id}
              className={`theme-btn ${theme === t.id ? 'active' : ''}`}
              data-theme={t.id}
              onClick={() => onThemeChange(t.id)}
              title={t.label}
            >
              {t.emoji}
            </button>
          ))}
        </div>
        <div className="role-toggle">
          <span>{role === 'admin' ? '🔑 Admin' : '👁 Vista'}</span>
          <button
            className={`role-switch ${role === 'admin' ? 'admin' : ''}`}
            onClick={() => onRoleChange(role === 'admin' ? 'viewer' : 'admin')}
            title="Cambiar rol"
          >
            <div className="role-switch-knob" />
          </button>
        </div>
      </div>
    </header>
  );
}
