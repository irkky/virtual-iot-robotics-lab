import { ArrowRight, Check, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ExperimentCard({ experiment, completed = false }) {
  return (
    <article className="experiment-card" style={{ '--experiment-accent': experiment.color }}>
      <div className="experiment-card-top">
        <span className="experiment-number">{String(['led-switch','traffic-light','street-light','ultrasonic','servo-motor','smart-home'].indexOf(experiment.id) + 1).padStart(2, '0')}</span>
        {completed && <span className="completed-tag"><Check size={14}/> Completed</span>}
      </div>
      <div className="experiment-icon" aria-hidden="true"><span /></div>
      <span className="difficulty-tag">{experiment.difficulty}</span>
      <h3>{experiment.title}</h3>
      <p>{experiment.description}</p>
      <div className="experiment-meta"><span>Classes {experiment.classes}</span><span><Clock3 size={15}/>{experiment.time}</span></div>
      <Link className="button button-small button-dark" to={`/experiments/${experiment.id}`}>{completed ? 'Run again' : 'Start experiment'} <ArrowRight size={17}/></Link>
    </article>
  );
}
