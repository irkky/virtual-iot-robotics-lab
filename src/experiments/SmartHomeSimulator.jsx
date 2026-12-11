import { useEffect, useState } from 'react';
import { Fan, Lightbulb, Thermometer } from 'lucide-react';
import ExperimentShell from '../components/ExperimentShell';

const DEFAULT_TEMP = 24;
const FAN_THRESHOLD = 28;

export default function SmartHomeSimulator({ onInteract }) {
  const [lightOn, setLightOn] = useState(false);
  const [fanOn, setFanOn] = useState(false);
  const [autoFan, setAutoFan] = useState(false);
  const [temperature, setTemperature] = useState(DEFAULT_TEMP);
  useEffect(() => { if (autoFan) setFanOn(temperature > FAN_THRESHOLD); }, [autoFan, temperature]);
  const reset = () => { setLightOn(false); setFanOn(false); setAutoFan(false); setTemperature(DEFAULT_TEMP); };
  const touch = (fn) => { fn(); onInteract?.(); };
  const autoExplanation = autoFan ? `Automatic mode compares the temperature with ${FAN_THRESHOLD}°C. The fan is ${fanOn ? 'on because the room is hotter than the threshold' : 'off because the room is at or below the threshold'}.` : 'Manual mode lets a person control the fan. Turn on automatic mode to let the temperature rule control it instead.';
  return (
    <ExperimentShell status={`Light ${lightOn ? 'ON' : 'OFF'} · Fan ${fanOn ? 'ON' : 'OFF'} · ${temperature}°C`} statusTone={temperature > FAN_THRESHOLD ? 'warning' : 'safe'} onReset={reset} explanation={autoExplanation} controls={
      <><div className="device-control-row"><button type="button" className={lightOn ? 'active light' : ''} onClick={() => touch(() => setLightOn((value) => !value))}><Lightbulb/><span>Room light</span><strong>{lightOn ? 'ON' : 'OFF'}</strong></button><button type="button" className={fanOn ? 'active fan' : ''} disabled={autoFan} onClick={() => touch(() => setFanOn((value) => !value))}><Fan/><span>Ceiling fan</span><strong>{fanOn ? 'ON' : 'OFF'}</strong></button></div><div className="control-group"><div className="control-heading"><label htmlFor="temperature">Room temperature</label><output>{temperature}°C</output></div><div className="range-row"><Thermometer/><input id="temperature" type="range" min="16" max="40" value={temperature} onChange={(event) => touch(() => setTemperature(Number(event.target.value)))} style={{ '--range-value': `${(temperature - 16) / 24 * 100}%` }}/></div><label className="auto-toggle"><input type="checkbox" checked={autoFan} onChange={(event) => touch(() => setAutoFan(event.target.checked))}/><span/><div><strong>Automatic fan mode</strong><small>Fan turns on above {FAN_THRESHOLD}°C</small></div></label></div></>
    }>
      <div className={`smart-room ${lightOn ? 'light-on' : ''}`}>
        <div className="room-wall"><div className="room-window"><i/><i/></div><div className="wall-frame"><span>SMART</span><small>HOME</small></div></div><div className="room-floor"/>
        <div className={`ceiling-light ${lightOn ? 'active' : ''}`}><span/><i/></div>
        <div className={`ceiling-fan ${fanOn ? 'spinning' : ''}`}><span className="fan-hub"/><i/><i/><i/></div>
        <div className="room-sofa"><span/><i/><i/></div><div className="room-table"><span/><i/></div>
        <div className="esp-controller"><strong>ESP32</strong><span>Virtual controller</span><i className={autoFan ? 'connected' : ''}/></div>
        <div className={`temp-display ${temperature > FAN_THRESHOLD ? 'hot' : ''}`}><Thermometer/><strong>{temperature}°C</strong><span>{autoFan ? 'AUTO' : 'MANUAL'}</span></div>
      </div>
    </ExperimentShell>
  );
}
