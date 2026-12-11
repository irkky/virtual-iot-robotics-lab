export default function ProgressBar({ value, label, color = 'var(--teal)', showValue = true }) {
  const safeValue = Math.min(100, Math.max(0, Number(value) || 0));
  return (
    <div className="progress-wrap">
      {(label || showValue) && <div className="progress-label"><span>{label}</span>{showValue && <strong>{safeValue}%</strong>}</div>}
      <div className="progress-track" role="progressbar" aria-label={label || 'Progress'} aria-valuemin="0" aria-valuemax="100" aria-valuenow={safeValue}>
        <span style={{ width: `${safeValue}%`, background: color }} />
      </div>
    </div>
  );
}
