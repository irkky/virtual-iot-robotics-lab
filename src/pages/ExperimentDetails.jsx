import { useState } from 'react';
import { ArrowLeft, Check, CheckCircle2, Circle, FlaskConical, Lightbulb, PackageOpen } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getExperimentById } from '../data/experiments';
import { useProgress } from '../context/ProgressContext';
import LEDSimulator from '../experiments/LEDSimulator';
import TrafficLightSimulator from '../experiments/TrafficLightSimulator';
import StreetLightSimulator from '../experiments/StreetLightSimulator';
import UltrasonicSimulator from '../experiments/UltrasonicSimulator';
import ServoMotorSimulator from '../experiments/ServoMotorSimulator';
import SmartHomeSimulator from '../experiments/SmartHomeSimulator';

const simulatorMap = {
  'led-switch': LEDSimulator,
  'traffic-light': TrafficLightSimulator,
  'street-light': StreetLightSimulator,
  ultrasonic: UltrasonicSimulator,
  'servo-motor': ServoMotorSimulator,
  'smart-home': SmartHomeSimulator,
};

export default function ExperimentDetails() {
  const { experimentId } = useParams();
  const experiment = getExperimentById(experimentId);
  const { progress, completeExperiment } = useProgress();
  const [hasInteracted, setHasInteracted] = useState(false);
  if (!experiment) return <Navigate to="/experiments" replace />;
  const Simulator = simulatorMap[experiment.id];
  const isComplete = progress.completedExperiments.includes(experiment.id);
  const finish = () => completeExperiment(experiment.id, experiment.title);
  const instructions = experiment.id === 'traffic-light' ? ['Press Start to begin the sequence.', 'Watch how only one light is active.', 'Try Stop, Start, and Reset.']
    : experiment.id === 'smart-home' ? ['Try the light and fan controls.', 'Change the room temperature.', 'Enable automatic fan mode and cross the threshold.']
    : ['Move or press the experiment control.', 'Observe the visual result and live value.', 'Read the explanation, then reset and try again.'];

  return (
    <section className="experiment-detail-page">
      <div className="experiment-detail-header"><div className="container"><Link className="back-link light" to="/experiments"><ArrowLeft/> All experiments</Link><div className="experiment-title-row"><div><span className="difficulty-tag light-tag">{experiment.difficulty} · Classes {experiment.classes}</span><h1>{experiment.title}</h1><p>{experiment.objective}</p></div><span className="big-experiment-number">LAB {String(Object.keys(simulatorMap).indexOf(experiment.id) + 1).padStart(2, '0')}</span></div></div></div>
      <div className="container experiment-detail-body">
        <div className="experiment-guide-grid">
          <article className="guide-card"><span><FlaskConical/></span><div><h2>Objective</h2><p>{experiment.objective}</p></div></article>
          <article className="guide-card"><span><PackageOpen/></span><div><h2>Virtual components</h2><p>{experiment.components.join(' · ')}</p></div></article>
        </div>
        <div className="instructions-strip"><strong>Try it:</strong>{instructions.map((instruction, index) => <span key={instruction}><i>{index + 1}</i>{instruction}</span>)}</div>
        <div className="lab-heading"><div><span className="eyebrow">Interactive simulation</span><h2>Experiment workspace</h2></div><span className="simulation-pill"><i/> Live simulation</span></div>
        <Simulator onInteract={() => setHasInteracted(true)} />
        <div className="complete-experiment-card"><div className={isComplete ? 'complete-icon done' : 'complete-icon'}>{isComplete ? <CheckCircle2/> : <Circle/>}</div><div><span className="eyebrow">Activity status</span><h2>{isComplete ? 'Experiment complete!' : hasInteracted ? 'Great observation!' : 'Try the controls to begin'}</h2><p>{isComplete ? 'Your progress is saved in this browser. You can run the simulation again whenever you like.' : hasInteracted ? 'Mark this experiment complete when you understand why the result changed.' : 'Interact with the simulation before marking it complete.'}</p></div><button className={`button ${isComplete ? 'button-success' : 'button-primary'}`} type="button" onClick={finish} disabled={!hasInteracted || isComplete}>{isComplete ? <><Check/> Completed</> : 'Mark as completed'}</button></div>
        <div className="learning-note"><Lightbulb/><div><h2>Remember</h2><p>This is a simplified educational model. It demonstrates the control idea without measuring or controlling physical hardware.</p></div></div>
      </div>
    </section>
  );
}
