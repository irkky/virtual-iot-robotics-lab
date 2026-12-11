import { useState } from 'react';
import { Ruler, ShieldAlert } from 'lucide-react';
import ExperimentShell from '../components/ExperimentShell';

const DEFAULT_DISTANCE = 120;
const DEFAULT_THRESHOLD = 40;

export default function UltrasonicSimulator({ onInteract }) {
  const [distance, setDistance] = useState(DEFAULT_DISTANCE);
  const [threshold, setThreshold] = useState(DEFAULT_THRESHOLD);
  const warning = distance <= threshold;
  const reset = () => { setDistance(DEFAULT_DISTANCE); setThreshold(DEFAULT_THRESHOLD); };
  const obstaclePosition = 18 + (distance / 200) * 64;
  return (
    <ExperimentShell status={warning ? `ALERT · Obstacle only ${distance} cm away` : `SAFE · Obstacle ${distance} cm away`} statusTone={warning ? 'danger' : 'safe'} onReset={reset} explanation={warning ? `The measured distance is within your ${threshold} cm warning zone. A robot could stop here to avoid a collision.` : `The echo indicates the obstacle is farther than your ${threshold} cm warning zone, so the path is currently safe.`} controls={
      <><div className="control-group"><div className="control-heading"><label htmlFor="distance">Obstacle distance</label><output>{distance} cm</output></div><div className="range-row"><Ruler/><input id="distance" type="range" min="5" max="200" value={distance} onChange={(event) => { setDistance(Number(event.target.value)); onInteract?.(); }} style={{ '--range-value': `${(distance - 5) / 195 * 100}%` }}/></div></div><div className="control-group"><div className="control-heading"><label htmlFor="threshold">Warning threshold</label><output>{threshold} cm</output></div><div className="range-row"><ShieldAlert/><input id="threshold" type="range" min="10" max="100" value={threshold} onChange={(event) => { setThreshold(Number(event.target.value)); onInteract?.(); }} style={{ '--range-value': `${(threshold - 10) / 90 * 100}%` }}/></div></div></>
    }>
      <div className={`ultrasonic-scene ${warning ? 'warning' : ''}`}>
        <div className="ultra-board"><span className="ultra-eye"/><span className="ultra-eye"/><small>HC-SR04</small></div>
        <div className="sound-waves"><i/><i/><i/></div>
        <div className="obstacle" style={{ left: `${obstaclePosition}%` }}><span/><strong>Obstacle</strong></div>
        <div className="distance-line" style={{ width: `${Math.max(8, obstaclePosition - 16)}%` }}><i/><span>{distance} cm</span></div>
        <div className="arduino-mini"><b>Arduino</b><i/><i/><i/></div>
        <div className="simulated-badge">SIMULATED READING</div>
      </div>
    </ExperimentShell>
  );
}
