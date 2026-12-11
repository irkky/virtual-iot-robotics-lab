import { useState } from 'react';
import { Award, BookOpen, CheckCircle2, FlaskConical, RotateCcw, ShieldCheck, Sparkles, Star, Trash2, Trophy, X } from 'lucide-react';
import PageHero from '../components/PageHero';
import ProgressBar from '../components/ProgressBar';
import { useProgress } from '../context/ProgressContext';
import { lessons } from '../data/lessons';
import { experiments } from '../data/experiments';

export default function Progress() {
  const { progress, stats, resetProgress } = useProgress();
  const [confirming, setConfirming] = useState(false);
  const bestByQuiz = progress.quizAttempts.reduce((result, attempt) => ({ ...result, [attempt.quizId]: Math.max(result[attempt.quizId] || 0, attempt.score) }), {});
  const badges = [
    { id: 'first-step', icon: Sparkles, title: 'First Spark', description: 'Complete your first activity', unlocked: stats.completedCount >= 1, color: '#f4b53e' },
    { id: 'lesson-learner', icon: BookOpen, title: 'Code Curious', description: 'Complete 4 coding lessons', unlocked: stats.lessonsCompleted >= 4, color: '#5b82f6' },
    { id: 'lab-explorer', icon: FlaskConical, title: 'Lab Explorer', description: 'Complete 3 experiments', unlocked: stats.experimentsCompleted >= 3, color: '#826ff2' },
    { id: 'quiz-star', icon: Trophy, title: 'Quiz Star', description: 'Score 4 or more in a quiz', unlocked: progress.quizAttempts.some((attempt) => attempt.score >= 4), color: '#ff7085' },
    { id: 'super-maker', icon: Award, title: 'Super Maker', description: 'Reach 75% overall progress', unlocked: stats.overallPercent >= 75, color: '#44c9a0' },
  ];
  const earned = badges.filter((badge) => badge.unlocked).length;

  const confirmReset = () => { resetProgress(); setConfirming(false); };
  return (
    <>
      <PageHero eyebrow="Progress & achievements" title="See how far you’ve come" description="Every completed lesson, experiment, and quiz adds another piece to your learning journey." tone="progress"><div className="progress-hero-medal"><Award/><i/></div></PageHero>
      <section className="section progress-page"><div className="container">
        <div className="overall-progress-card"><div className="overall-ring" style={{ '--progress': `${stats.overallPercent * 3.6}deg` }}><span><strong>{stats.overallPercent}%</strong>overall</span></div><div className="overall-copy"><span className="eyebrow">Class {progress.selectedClass} learning journey</span><h2>{stats.overallPercent >= 75 ? 'You’re becoming a super maker!' : stats.overallPercent >= 35 ? 'Your skills are growing!' : 'A great journey has begun!'}</h2><p>Complete lessons, experiments, and one quiz at each level to reach 100%.</p><ProgressBar value={stats.overallPercent} color="linear-gradient(90deg, #45c9c6, #7968ed)"/></div><div className="badge-count"><Award/><strong>{earned}/{badges.length}</strong><span>badges earned</span></div></div>
        <div className="progress-stat-grid">
          <article><span className="blue"><BookOpen/></span><strong>{stats.lessonsCompleted}/{lessons.length}</strong><p>Coding lessons</p><ProgressBar value={Math.round(stats.lessonsCompleted / lessons.length * 100)} showValue={false} color="#5b82f6"/></article>
          <article><span className="purple"><FlaskConical/></span><strong>{stats.experimentsCompleted}/{experiments.length}</strong><p>Experiments</p><ProgressBar value={Math.round(stats.experimentsCompleted / experiments.length * 100)} showValue={false} color="#826ff2"/></article>
          <article><span className="yellow"><Trophy/></span><strong>{stats.uniqueQuizzes}/3</strong><p>Quiz levels tried</p><ProgressBar value={Math.round(stats.uniqueQuizzes / 3 * 100)} showValue={false} color="#f4b53e"/></article>
        </div>
        <section className="achievements-section"><div className="panel-heading"><div><span className="eyebrow">Achievement shelf</span><h2>Your learning badges</h2><p>Badges unlock automatically as you explore.</p></div></div><div className="badge-grid">{badges.map(({ icon: Icon, ...badge }) => <article key={badge.id} className={badge.unlocked ? 'unlocked' : 'locked'} style={{ '--badge-color': badge.color }}><span className="badge-medallion"><Icon/>{badge.unlocked && <i><CheckCircle2/></i>}</span><h3>{badge.title}</h3><p>{badge.description}</p><strong>{badge.unlocked ? 'Unlocked!' : 'Keep exploring'}</strong></article>)}</div></section>
        <div className="progress-details-grid">
          <section className="panel checklist-panel"><div className="panel-heading"><div><span className="eyebrow">Activity checklist</span><h2>Completed work</h2></div></div><div className="checklist-groups"><div><h3><BookOpen/> Lessons</h3>{lessons.map((lesson) => <span key={lesson.id} className={progress.completedLessons.includes(lesson.id) ? 'done' : ''}>{progress.completedLessons.includes(lesson.id) ? <CheckCircle2/> : <span className="empty-check"/>}{lesson.title}</span>)}</div><div><h3><FlaskConical/> Experiments</h3>{experiments.map((experiment) => <span key={experiment.id} className={progress.completedExperiments.includes(experiment.id) ? 'done' : ''}>{progress.completedExperiments.includes(experiment.id) ? <CheckCircle2/> : <span className="empty-check"/>}{experiment.title}</span>)}</div></div></section>
          <section className="panel score-panel"><div className="panel-heading"><div><span className="eyebrow">Quiz record</span><h2>Best scores</h2></div></div>{['junior','intermediate','advanced'].map((quizId) => <div className="score-row" key={quizId}><span className="score-star"><Star/></span><div><strong>{quizId === 'advanced' ? 'Advanced Beginner' : quizId[0].toUpperCase() + quizId.slice(1)}</strong><small>{bestByQuiz[quizId] !== undefined ? `${progress.quizAttempts.filter((attempt) => attempt.quizId === quizId).length} attempt(s)` : 'Not attempted yet'}</small></div><b>{bestByQuiz[quizId] !== undefined ? `${bestByQuiz[quizId]}/5` : '—'}</b></div>)}</section>
        </div>
        <div className="local-storage-note"><ShieldCheck/><div><strong>Your progress is private</strong><p>It is stored only in this browser using LocalStorage. No account or personal information is used.</p></div></div>
        <div className="reset-zone"><div><h2>Reset learning progress</h2><p>This clears completed activities and quiz scores, but keeps your selected class.</p></div><button className="button button-danger-soft" type="button" onClick={() => setConfirming(true)}><RotateCcw/> Reset progress</button></div>
      </div></section>
      {confirming && <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setConfirming(false); }}><div className="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="reset-title" aria-describedby="reset-description"><button className="dialog-close" type="button" onClick={() => setConfirming(false)} aria-label="Close reset dialog"><X/></button><span className="dialog-danger-icon"><Trash2/></span><h2 id="reset-title">Reset all progress?</h2><p id="reset-description">Completed lessons, experiments, recent activity, badges, and quiz scores will be removed from this browser. This cannot be undone.</p><div><button className="button button-soft" type="button" onClick={() => setConfirming(false)}>Keep my progress</button><button className="button button-danger" type="button" onClick={confirmReset}><Trash2/> Yes, reset</button></div></div></div>}
    </>
  );
}
