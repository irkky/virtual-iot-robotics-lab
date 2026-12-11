import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Check, CheckCircle2, ChevronDown, ChevronUp, CircleHelp, Clock3, Code2, Lightbulb, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero';
import ProgressBar from '../components/ProgressBar';
import { lessons } from '../data/lessons';
import { useProgress } from '../context/ProgressContext';

export default function CodingLessons() {
  const { progress, completeLesson } = useProgress();
  const initialId = window.location.hash.slice(1);
  const [openLesson, setOpenLesson] = useState(lessons.some((lesson) => lesson.id === initialId) ? initialId : null);
  const [filter, setFilter] = useState('recommended');
  const visible = useMemo(() => lessons.filter((lesson) => filter === 'all' || lesson.minClass <= progress.selectedClass), [filter, progress.selectedClass]);
  const lessonPercent = Math.round(progress.completedLessons.length / lessons.length * 100);

  useEffect(() => {
    if (!openLesson) return;
    window.setTimeout(() => document.getElementById(openLesson)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }, [openLesson]);

  return (
    <>
      <PageHero eyebrow="Coding lessons" title="Think like a programmer" description="Learn the ideas behind code with everyday examples, tiny programs, and quick questions." tone="blue"><div className="code-hero-card" aria-hidden="true"><span>&lt;/&gt;</span><i>if</i><b>loop</b></div></PageHero>
      <section className="section lessons-section"><div className="container">
        <div className="lesson-overview"><div><span className="lesson-overview-icon"><BookOpen/></span><div><span className="eyebrow">Your lesson progress</span><h2>{progress.completedLessons.length} of {lessons.length} completed</h2></div></div><div className="lesson-progress"><ProgressBar value={lessonPercent} color="linear-gradient(90deg, #48c8c7, #6f6dea)"/><span>Saved locally in this browser</span></div></div>
        <div className="lesson-toolbar"><div><h2>Lesson library</h2><p>Open a lesson and learn at your own pace.</p></div><div className="segmented-control" role="group" aria-label="Lesson filters"><button type="button" className={filter === 'recommended' ? 'active' : ''} onClick={() => setFilter('recommended')}>For Class {progress.selectedClass}</button><button type="button" className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>Show all</button></div></div>
        <div className="lessons-list">
          {visible.map((lesson) => {
            const isOpen = openLesson === lesson.id;
            const completed = progress.completedLessons.includes(lesson.id);
            return <article className={`lesson-card ${isOpen ? 'is-open' : ''} ${completed ? 'is-complete' : ''}`} id={lesson.id} key={lesson.id}>
              <button className="lesson-card-header" type="button" onClick={() => setOpenLesson(isOpen ? null : lesson.id)} aria-expanded={isOpen}>
                <span className="lesson-number">{completed ? <Check/> : lesson.number}</span><span className="lesson-title"><span className="mini-label">Classes {lesson.classes} · <Clock3 size={13}/> {lesson.duration}</span><strong>{lesson.title}</strong><small>{lesson.summary}</small></span><span className="lesson-state">{completed && <em><CheckCircle2/> Done</em>}{isOpen ? <ChevronUp/> : <ChevronDown/>}</span>
              </button>
              {isOpen && <div className="lesson-content">
                <div className="lesson-main"><section><h3><Sparkles/> The simple idea</h3><p>{lesson.explanation}</p></section><section className="everyday-example"><h3><Lightbulb/> Everyday example</h3><p>{lesson.everyday}</p></section>
                  {lesson.visualSteps && <div className="visual-algorithm">{lesson.visualSteps.map((step, index) => <span key={step}><i>{index + 1}</i>{step}{index < lesson.visualSteps.length - 1 && <ArrowRight/>}</span>)}</div>}
                  {lesson.code && <section><h3><Code2/> Small code example</h3><pre><code>{lesson.code}</code></pre><p className="code-explanation">{lesson.codeExplanation}</p></section>}
                </div>
                <aside className="practice-card"><CircleHelp/><span className="eyebrow">Think about it</span><h3>Practice question</h3><p>{lesson.question}</p><label><span>Your idea (optional)</span><textarea rows="3" placeholder="Type your thought here…" /></label></aside>
                <div className="lesson-complete-row"><div><strong>{completed ? 'Lesson completed' : 'Ready to move on?'}</strong><span>{completed ? 'Nice work—your progress is saved.' : 'Mark the lesson after you have read and understood it.'}</span></div><button className={`button ${completed ? 'button-success' : 'button-primary'}`} type="button" disabled={completed} onClick={() => completeLesson(lesson.id, lesson.title)}>{completed ? <><Check/> Completed</> : 'Mark as completed'}</button></div>
              </div>}
            </article>;
          })}
        </div>
      </div></section>
    </>
  );
}
