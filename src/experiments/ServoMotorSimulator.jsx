import { useState } from 'react';
import { Gauge } from 'lucide-react';
import ExperimentShell from '../components/ExperimentShell';

const DEFAULT_ANGLE = 90;

export default function ServoMotorSimulator({ onInteract }) {
  const [angle, setAngle] = useState(DEFAULT_ANGLE);
  const setAndTrack = (value) => { setAngle(Number(value)); onInteract?.(); };
  return (
    <ExperimentShell status={`Servo positioned at ${angle}°`} statusTone="safe" onReset={() => setAngle(DEFAULT_ANGLE)} explanation={`The control signal requests ${angle}°. Gears turn the arm while internal feedback compares the real position with the target, then holds it there.`} controls={
      <div className="control-group"><div className="control-heading"><label htmlFor="servo-angle">Servo angle</label><output>{angle}°</output></div><div className="range-row"><Gauge/><input id="servo-angle" type="range" min="0" max="180" value={angle} onChange={(event) => setAndTrack(event.target.value)} style={{ '--range-value': `${angle / 180 * 100}%` }}/></div><div className="preset-row" aria-label="Servo angle presets">{[0, 90, 180].map((preset) => <button className={angle === preset ? 'active' : ''} type="button" key={preset} onClick={() => setAndTrack(preset)}>{preset}°</button>)}</div></div>
    }>
      <div className="servo-scene">
        <div className="angle-dial"><span>0°</span><span>90°</span><span>180°</span><i className="dial-arc"/></div>
        <div className="servo-unit"><div className="servo-top"><span className="servo-hub"/><span className="servo-arm" style={{ transform: `translateX(-50%) rotate(${angle - 90}deg)` }}><i/></span></div><div className="servo-body"><strong>SERVO</strong><small>POSITION MOTOR</small></div><span className="servo-wire red"/><span className="servo-wire yellow"/><span className="servo-wire brown"/></div>
        <div className="angle-readout"><strong>{angle}°</strong><span>target angle</span></div>
      </div>
    </ExperimentShell>
  );
}
