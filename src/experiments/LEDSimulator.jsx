import { useState } from 'react';
import { Power } from 'lucide-react';
import ExperimentShell from '../components/ExperimentShell';

export default function LEDSimulator({ onInteract }) {
  const [isOn, setIsOn] = useState(false);
  const toggle = () => { setIsOn((value) => !value); onInteract?.(); };
  const reset = () => setIsOn(false);
  return (
    <ExperimentShell status={isOn ? 'Switch ON · LED glowing' : 'Switch OFF · LED dark'} statusTone={isOn ? 'safe' : 'neutral'} onReset={reset} explanation={isOn ? 'The switch closes the circuit. Current now has a complete path from the battery, through the LED, and back.' : 'The open switch breaks the path, so electric current cannot flow through the LED.'} controls={
      <div className="control-group"><div className="control-heading"><label htmlFor="led-switch">Virtual switch</label><output>{isOn ? 'ON' : 'OFF'}</output></div><button id="led-switch" className={`power-switch ${isOn ? 'is-on' : ''}`} type="button" role="switch" aria-checked={isOn} onClick={toggle}><span><Power/></span><strong>{isOn ? 'Turn OFF' : 'Turn ON'}</strong></button></div>
    }>
      <div className={`led-circuit ${isOn ? 'powered' : ''}`}>
        <div className="circuit-battery"><span>+</span><strong>9V</strong><span>−</span></div>
        <svg viewBox="0 0 600 270" aria-hidden="true"><path className="circuit-wire" d="M113 72H272M330 72h156v136H330M270 208H113V72"/><path className="current-flow" d="M113 72H272M330 72h156v136H330M270 208H113V72"/><circle cx="300" cy="72" r="28" className="switch-node"/><path d={isOn ? 'M278 72h44' : 'M278 72l40-29'} className="switch-arm"/><circle cx="300" cy="208" r="32" className="led-bulb"/><path d="M289 237v20M311 237v20" className="led-legs"/></svg>
        <div className="led-rays"><i/><i/><i/><i/><i/><i/></div><span className="stage-label label-switch">Switch</span><span className="stage-label label-led">LED</span><span className="stage-label label-battery">Battery</span>
      </div>
    </ExperimentShell>
  );
}
