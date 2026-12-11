import { ArrowRight, BookOpen, CheckCircle2, CircuitBoard, Clock3, FlaskConical, Play, Sparkles, Target, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import ClassSelector from '../components/ClassSelector';
import PageHero from '../components/PageHero';
import ProgressBar from '../components/ProgressBar';
import { useProgress } from '../context/ProgressContext';
import { lessons } from '../data/lessons';
import { experiments } from '../data/experiments';

export default function Dashboard() {
  const { progress, stats, storageError } = useProgress();
  const nextLesson = lessons.find((lesson) => lesson.minClass <= progress.selectedClass && !progress.completedLessons.includes(lesson.id)) || lessons.find((lesson) => !progress.completedLessons.includes(lesson.id));
  const nextExperiment = experiments.find((experiment) => experiment.minClass <= progress.selectedClass && experiment.maxClass >= progress.selectedClass && !progress.completedExperiments.includes(experiment.id)) || experiments.find((experiment) => !progress.completedExperiments.includes(experiment.id));

  return (
    <>
      <PageHero eyebrow="My learning space" title={`Welcome, Class ${progress.selectedClass} explorer!`} description="Your next discovery is ready. Keep experimenting, learning, and growing." tone="dashboard">
        <div className="hero-progress-ring" style={{ '--progress': `${stats.overallPercent * 3.6}deg` }}><span><strong>{stats.overallPercent}%</strong>complete</span></div>
      </PageHero>
      <section className="section dashboard-section">
        <div className="container">
          {storageError && <div className="notice notice-warning" role="alert">Your browser blocked local storage. You can keep learning, but progress may not remain after refresh.</div>}
          <div className="dashboard-class-card"><div><span className="eyebrow">Learning level</span><h2>Class {progress.selectedClass}</h2><p>Choose another class at any time. Activities are recommended, never locked.</p></div><ClassSelector compact /></div>
          <div className="stat-grid">
            <article className="stat-card stat-blue"><span><BookOpen/></span><div><strong>{stats.lessonsCompleted}<small>/{lessons.length}</small></strong><p>Lessons completed</p></div></article>
            <article className="stat-card stat-purple"><span><FlaskConical/></span><div><strong>{stats.experimentsCompleted}<small>/{experiments.length}</small></strong><p>Experiments completed</p></div></article>
            <article className="stat-card stat-yellow"><span><Trophy/></span><div><strong>{stats.quizzesAttempted}</strong><p>Quiz attempts</p></div></article>
            <article className="stat-card stat-teal"><span><Target/></span><div><strong>{stats.overallPercent}%</strong><p>Overall progress</p></div></article>
          </div>

          <div className="dashboard-main-grid">
            <div className="dashboard-column">
              <div className="panel-heading"><div><span className="eyebrow">Continue your journey</span><h2>Recommended next</h2></div></div>
              {nextLesson ? <article className="continue-card"><span className="continue-icon"><BookOpen/></span><div><span className="mini-label">Coding lesson · {nextLesson.duration}</span><h3>{nextLesson.title}</h3><p>{nextLesson.summary}</p><Link className="button button-primary button-small" to={`/lessons#${nextLesson.id}`}>Continue learning <ArrowRight size={17}/></Link></div></article> : <article className="continue-card finished"><CheckCircle2/><div><h3>All lessons complete!</h3><p>You have finished every coding lesson. Brilliant work.</p></div></article>}
              {nextExperiment && <article className="continue-card alternate"><span className="continue-icon"><FlaskConical/></span><div><span className="mini-label">Virtual experiment · Classes {nextExperiment.classes}</span><h3>{nextExperiment.title}</h3><p>{nextExperiment.description}</p><Link className="button button-dark button-small" to={`/experiments/${nextExperiment.id}`}><Play size={16} fill="currentColor"/> Start experiment</Link></div></article>}
            </div>
            <aside className="dashboard-column">
              <div className="panel recent-panel"><div className="panel-heading"><div><span className="eyebrow">Your activity</span><h2>Recent learning</h2></div><Link className="text-link" to="/progress">See all</Link></div>
                {progress.recentActivities.length ? <ul className="activity-list">{progress.recentActivities.slice(0, 5).map((activity) => <li key={activity.id}><span className={`activity-dot ${activity.type}`}><CheckCircle2/></span><div><strong>{activity.label}</strong><span><Clock3 size={13}/>{activity.date}</span></div></li>)}</ul> : <div className="empty-mini"><Sparkles/><h3>Your journey starts here</h3><p>Complete a lesson or experiment and it will appear here.</p></div>}
              </div>
              <div className="panel progress-summary"><div className="panel-heading"><div><span className="eyebrow">At a glance</span><h2>Subject progress</h2></div></div>
                <ProgressBar label="Coding lessons" value={Math.round(stats.lessonsCompleted / lessons.length * 100)} color="#5b82f6" />
                <ProgressBar label="Virtual experiments" value={Math.round(stats.experimentsCompleted / experiments.length * 100)} color="#816df4" />
                <ProgressBar label="Knowledge quizzes" value={Math.round(stats.uniqueQuizzes / 3 * 100)} color="#f4b53e" />
                <Link className="button button-soft button-full" to="/progress">View full progress <ArrowRight size={17}/></Link>
              </div>
            </aside>
          </div>
          <div className="quick-links"><h2>Quick explore</h2><div><Link to="/components"><CircuitBoard/> Component library <ArrowRight/></Link><Link to="/experiments"><FlaskConical/> All experiments <ArrowRight/></Link><Link to="/quiz"><Trophy/> Take a quiz <ArrowRight/></Link></div></div>
        </div>
      </section>
    </>
  );
}
