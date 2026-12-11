import { FlaskConical, Info, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import ExperimentCard from '../components/ExperimentCard';
import PageHero from '../components/PageHero';
import { experiments } from '../data/experiments';
import { useProgress } from '../context/ProgressContext';

export default function Experiments() {
  const { progress } = useProgress();
  const [filter, setFilter] = useState('all');
  const visible = experiments.filter((experiment) => filter === 'all' || (filter === 'recommended' ? experiment.minClass <= progress.selectedClass && experiment.maxClass >= progress.selectedClass : experiment.difficulty === filter));
  return (
    <>
      <PageHero eyebrow="Virtual experiments" title="Turn ideas into action" description="Change each control, watch the simulation respond, and discover why the result happens." tone="purple"><div className="hero-flask" aria-hidden="true"><FlaskConical/><i/><i/><i/></div></PageHero>
      <section className="section experiment-list-section"><div className="container">
        <div className="experiment-toolbar"><div><h2>Choose an experiment</h2><p>{progress.completedExperiments.length} of {experiments.length} completed</p></div><label className="select-box"><SlidersHorizontal size={18}/><span className="sr-only">Filter experiments</span><select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All difficulty levels</option><option value="recommended">Recommended for Class {progress.selectedClass}</option><option value="Junior">Junior</option><option value="Intermediate">Intermediate</option><option value="Advanced Beginner">Advanced Beginner</option></select></label></div>
        <div className="notice notice-info"><Info/><span><strong>Safe to explore:</strong> These are simplified educational simulations. They do not connect to real equipment.</span></div>
        <div className="experiment-grid wide">{visible.map((experiment) => <ExperimentCard key={experiment.id} experiment={experiment} completed={progress.completedExperiments.includes(experiment.id)} />)}</div>
      </div></section>
    </>
  );
}
