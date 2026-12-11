import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import ExperimentShell from '../components/ExperimentShell';

const DEFAULT_BRIGHTNESS = 75;
const THRESHOLD = 40;

export default function StreetLightSimulator({ onInteract }) {
  const [brightness, setBrightness] = useState(DEFAULT_BRIGHTNESS);
  const lampOn = brightness < THRESHOLD;
  const update = (event) => { setBrightness(Number(event.target.value)); onInteract?.(); };
  return (
    <ExperimentShell status={lampOn ? 'Dark detected · Street light ON' : 'Daylight detected · Street light OFF'} statusTone={lampOn ? 'warning' : 'safe'} onReset={() => setBrightness(DEFAULT_BRIGHTNESS)} explanation={lampOn ? `Brightness is below the ${THRESHOLD}% threshold. The LDR circuit tells the controller it is dark, so it switches the lamp on.` : `Brightness is at or above the ${THRESHOLD}% threshold. There is enough daylight, so the controller saves energy by keeping the lamp off.`} controls={
      <div className="control-group"><div className="control-heading"><label htmlFor="brightness">Environmental brightness</label><output>{brightness}%</output></div><div className="range-row"><Moon/><input id="brightness" type="range" min="0" max="100" value={brightness} onChange={update} style={{ '--range-value': `${brightness}%` }}/><Sun/></div><div className="threshold-note">Automatic ON threshold: below <strong>{THRESHOLD}%</strong></div></div>
    }>
      <div className={`street-scene ${lampOn ? 'night' : ''}`} style={{ '--sky-light': brightness / 100 }}>
        <div className="sun-moon">{lampOn ? <Moon/> : <Sun/>}</div><div className="scene-stars"><i/><i/><i/><i/><i/></div><div className="city-line"><i/><i/><i/><i/><i/></div>
        <div className={`street-lamp ${lampOn ? 'lit' : ''}`}><span className="lamp-head"/><span className="lamp-glow"/><span className="lamp-post"/><span className="lamp-base"/></div>
        <div className="ldr-station"><span className="ldr-face"><i/></span><strong>LDR</strong><small>{brightness}% light</small></div><div className="scene-ground"/>
      </div>
    </ExperimentShell>
  );
}
