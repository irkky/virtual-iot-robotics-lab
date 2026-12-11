import { ArrowRight, BookOpen, Bot, CheckCircle2, CircuitBoard, FlaskConical, Lightbulb, Play, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import ClassSelector from '../components/ClassSelector';
import ExperimentCard from '../components/ExperimentCard';
import SectionHeading from '../components/SectionHeading';
import { experiments } from '../data/experiments';
import { useProgress } from '../context/ProgressContext';

const modules = [
  { icon: CircuitBoard, title: 'Meet Components', text: 'Explore 12 essential electronic parts through clear visual guides.', color: '#43c7c9', to: '/components', count: '12 components' },
  { icon: FlaskConical, title: 'Try Experiments', text: 'Control lights, sensors, motors, and a smart room in real time.', color: '#7868ef', to: '/experiments', count: '6 simulations' },
  { icon: BookOpen, title: 'Learn Coding', text: 'Build programming ideas step by step with friendly examples.', color: '#ffb743', to: '/lessons', count: '8 lessons' },
  { icon: Trophy, title: 'Test Yourself', text: 'Take an age-appropriate quiz and collect learning badges.', color: '#ff6c83', to: '/quiz', count: '3 levels' },
];

export default function Home() {
  const { progress } = useProgress();
  const featured = experiments.filter((experiment) => experiment.minClass <= progress.selectedClass && experiment.maxClass >= progress.selectedClass).slice(0, 3);
  const featuredExperiments = featured.length >= 2 ? featured : experiments.slice(0, 3);

  return (
    <>
      <section className="home-hero">
        <div className="hero-orb hero-orb-one"/><div className="hero-orb hero-orb-two"/>
        <div className="container home-hero-grid">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light"><Sparkles size={15}/> Explore · Build · Discover</span>
            <h1>Learn Electronics, IoT & Robotics <em>the Fun Way!</em></h1>
            <p>Step into a hands-on virtual lab where circuits glow, sensors react, and your ideas come alive—no hardware needed.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/dashboard">Start learning <ArrowRight size={19}/></Link>
              <Link className="button button-ghost-light" to="/experiments"><Play size={18} fill="currentColor"/> Explore experiments</Link>
            </div>
            <div className="hero-trust"><span><CheckCircle2/> Classes 1–9</span><span><CheckCircle2/> No sign-up</span><span><CheckCircle2/> Progress saved</span></div>
          </div>
          <div className="hero-lab-art" aria-label="Friendly robot working with an electronic circuit" role="img">
            <div className="art-chip chip-one"><CircuitBoard/><span>INPUT</span></div>
            <div className="art-chip chip-two"><Lightbulb/><span>OUTPUT</span></div>
            <div className="robot-wrap">
              <div className="robot-antenna"><i/></div>
              <div className="robot-head"><span className="robot-eye left"/><span className="robot-eye right"/><span className="robot-smile"/></div>
              <div className="robot-body"><span>R</span><i/><i/><i/></div>
              <div className="robot-arm arm-left"/><div className="robot-arm arm-right"/>
            </div>
            <div className="circuit-desk"><span className="desk-led"/><span className="desk-board"/><span className="desk-wire"/></div>
            <span className="spark spark-one">✦</span><span className="spark spark-two">✦</span>
          </div>
        </div>
        <div className="hero-wave"/>
      </section>

      <section className="section class-choice-section">
        <div className="container"><ClassSelector /></div>
      </section>

      <section className="section modules-section">
        <div className="container">
          <SectionHeading eyebrow="Your learning path" title="Everything you need to start making" description="Build confidence one colourful, interactive step at a time." />
          <div className="module-grid">
            {modules.map(({ icon: Icon, title, text, color, to, count }) => (
              <Link className="module-card" to={to} key={title} style={{ '--module-color': color }}>
                <span className="module-icon"><Icon/></span><span className="mini-label">{count}</span><h3>{title}</h3><p>{text}</p><span className="text-link">Explore module <ArrowRight size={17}/></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <SectionHeading eyebrow={`Picked for Class ${progress.selectedClass}`} title="Featured virtual experiments" description="Move the controls and see each science idea respond immediately." action={<Link className="text-link" to="/experiments">View all <ArrowRight size={17}/></Link>} align="left" />
          <div className="experiment-grid">{featuredExperiments.map((experiment) => <ExperimentCard key={experiment.id} experiment={experiment} completed={progress.completedExperiments.includes(experiment.id)} />)}</div>
        </div>
      </section>

      <section className="section how-section">
        <div className="container how-grid">
          <div className="how-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><Bot className="how-bot"/><span className="how-badge badge-a"><Lightbulb/> Learn</span><span className="how-badge badge-b"><FlaskConical/> Try</span><span className="how-badge badge-c"><Trophy/> Achieve</span></div>
          <div className="how-copy"><span className="eyebrow">Simple by design</span><h2>How your virtual lab works</h2><p>Every topic follows the same friendly journey, so you always know what to do next.</p>
            <ol className="how-steps">
              <li><span>1</span><div><h3>Choose what interests you</h3><p>Start with a component, coding idea, or experiment.</p></div></li>
              <li><span>2</span><div><h3>Learn with visuals</h3><p>Short explanations turn unfamiliar words into clear ideas.</p></div></li>
              <li><span>3</span><div><h3>Interact and observe</h3><p>Change a control, predict the result, and see what happens.</p></div></li>
              <li><span>4</span><div><h3>Track your growth</h3><p>Complete activities, try quizzes, and unlock badges.</p></div></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section safety-section">
        <div className="container safety-banner"><span><ShieldCheck/></span><div><h2>A safe place to experiment</h2><p>Everything runs inside your browser. No accounts, real hardware, external connections, or personal data are required.</p></div><Link className="button button-light" to="/dashboard">Open my dashboard <ArrowRight size={18}/></Link></div>
      </section>
    </>
  );
}
