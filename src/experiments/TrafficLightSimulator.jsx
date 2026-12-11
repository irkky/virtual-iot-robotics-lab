import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import ExperimentShell from '../components/ExperimentShell';

const lights = [
  { name: 'Green', message: 'GO — the path is clear', duration: 2200, tone: 'safe' },
  { name: 'Yellow', message: 'WAIT — prepare to stop', duration: 1000, tone: 'warning' },
  { name: 'Red', message: 'STOP — traffic must wait', duration: 2200, tone: 'danger' },
];

export default function TrafficLightSimulator({ onInteract }) {
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const active = lights[index];

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % lights.length), active.duration);
    return () => window.clearTimeout(timer);
  }, [running, index, active.duration]);

  const start = () => { setRunning(true); onInteract?.(); };
  const stop = () => setRunning(false);
  const reset = () => { setRunning(false); setIndex(0); };

  return (
    <ExperimentShell status={`${active.name} · ${running ? 'Sequence running' : 'Paused'}`} statusTone={active.tone} onReset={reset} explanation={`${active.message}. A controller changes one output at a time using a repeating timed sequence: Green → Yellow → Red → Green.`} controls={
      <div className="control-group"><div className="control-heading"><label>Sequence controls</label><output>{running ? 'RUNNING' : 'STOPPED'}</output></div><div className="button-row"><button className="button button-success" type="button" onClick={start} disabled={running}><Play size={17} fill="currentColor"/> Start</button><button className="button button-soft" type="button" onClick={stop} disabled={!running}><Pause size={17} fill="currentColor"/> Stop</button><button className="icon-button" type="button" onClick={reset} aria-label="Reset traffic light"><RotateCcw/></button></div></div>
    }>
      <div className="traffic-scene">
        <div className="sky-cloud cloud-a"/><div className="sky-cloud cloud-b"/>
        <div className="traffic-signal"><div className={`signal-light red ${active.name === 'Red' ? 'active' : ''}`}/><div className={`signal-light yellow ${active.name === 'Yellow' ? 'active' : ''}`}/><div className={`signal-light green ${active.name === 'Green' ? 'active' : ''}`}/></div>
        <div className="signal-pole"/><div className="road"><span/><span/><span/></div>
        <div className={`tiny-car ${running ? 'driving' : ''} ${active.name === 'Red' ? 'stopped' : ''}`}><i/><b/><b/></div>
        <div className={`traffic-message ${active.name.toLowerCase()}`}><strong>{active.name}</strong><span>{active.message}</span></div>
      </div>
    </ExperimentShell>
  );
}
