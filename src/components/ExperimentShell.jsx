import { RotateCcw } from 'lucide-react';

export default function ExperimentShell({ status, statusTone = 'neutral', onReset, children, explanation, controls }) {
  return (
    <div className="simulator-shell">
      <div className="simulator-stage">{children}</div>
      <div className="simulator-controls">
        <div className="live-status"><span>Live result</span><strong className={`status-${statusTone}`}><i/>{status}</strong></div>
        {controls}
        <div className="result-explanation"><strong>Why?</strong><p>{explanation}</p></div>
        <button className="button button-soft button-full" type="button" onClick={onReset}><RotateCcw size={17}/> Reset experiment</button>
      </div>
    </div>
  );
}
