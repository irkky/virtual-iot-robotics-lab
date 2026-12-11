import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, CircleX, RefreshCcw, Trophy } from 'lucide-react';
import PageHero from '../components/PageHero';
import ProgressBar from '../components/ProgressBar';
import { levelForClass, quizLevels } from '../data/quizzes';
import { useProgress } from '../context/ProgressContext';

export default function Quiz() {
  const { progress, saveQuizAttempt } = useProgress();
  const [level, setLevel] = useState(() => levelForClass(progress.selectedClass));
  const [started, setStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const quiz = quizLevels[level];
  const question = quiz.questions[questionIndex];

  useEffect(() => { if (!started) setLevel(levelForClass(progress.selectedClass)); }, [progress.selectedClass, started]);

  const reset = (keepStarted = true) => { setQuestionIndex(0); setSelected(null); setSubmitted(false); setScore(0); setFinished(false); setStarted(keepStarted); };
  const submit = () => { if (selected === null || submitted) return; setSubmitted(true); if (selected === question.answer) setScore((value) => value + 1); };
  const next = () => {
    if (questionIndex === quiz.questions.length - 1) {
      const finalScore = score + (selected === question.answer && !submitted ? 1 : 0);
      if (!submitted && selected === question.answer) setScore(finalScore);
      setFinished(true);
      saveQuizAttempt(quiz.id, quiz.label, finalScore, quiz.questions.length);
      return;
    }
    setQuestionIndex((value) => value + 1); setSelected(null); setSubmitted(false);
  };

  return (
    <>
      <PageHero eyebrow="Knowledge quiz" title="What have you discovered?" description="Choose your level, answer five friendly questions, and learn from every result." tone="quiz"><div className="quiz-hero-trophy"><Trophy/><i>★</i></div></PageHero>
      <section className="section quiz-section"><div className="container quiz-container">
        {!started ? <div className="quiz-start">
          <div className="quiz-start-heading"><span className="eyebrow">Pick your challenge</span><h2>Choose a quiz level</h2><p>We selected the best match for Class {progress.selectedClass}. You can try any level.</p></div>
          <div className="quiz-level-grid">{Object.values(quizLevels).map((item) => <button key={item.id} type="button" onClick={() => setLevel(item.id)} className={level === item.id ? 'selected' : ''} style={{ '--quiz-color': item.color }}><span className="quiz-level-icon">{item.id === 'junior' ? '🌱' : item.id === 'intermediate' ? '⚙️' : '🚀'}</span><strong>{item.label}</strong><small>{item.classes}</small><em>{item.questions.length} questions</em>{level === item.id && <CheckCircle2/>}</button>)}</div>
          <div className="quiz-ready-card"><div><Trophy/><span><strong>{quiz.label} quiz</strong><small>{quiz.classes} · 5 questions · Instant feedback</small></span></div><button className="button button-primary" type="button" onClick={() => { reset(true); setStarted(true); }}>Start quiz <ArrowRight/></button></div>
        </div> : finished ? <div className="quiz-results">
          <div className="result-confetti"><i>✦</i><i>★</i><i>✦</i></div><span className="result-trophy"><Trophy/></span><span className="eyebrow">Quiz complete</span><h2>{score >= 4 ? 'Excellent exploring!' : score >= 3 ? 'Good thinking!' : 'Keep discovering!'}</h2><p>You scored</p><strong className="big-score">{score}<small>/{quiz.questions.length}</small></strong><p>{score >= 4 ? 'You have a strong understanding of these ideas.' : 'Every attempt helps your brain build stronger connections.'}</p>
          <div className="results-actions"><button className="button button-primary" type="button" onClick={() => reset(true)}><RefreshCcw/> Retry quiz</button><button className="button button-soft" type="button" onClick={() => reset(false)}><ArrowLeft/> Choose another level</button></div>
        </div> : <div className="quiz-play">
          <div className="quiz-topline"><button type="button" className="back-link as-button" onClick={() => reset(false)}><ArrowLeft/> Exit quiz</button><span>{quiz.label} · {quiz.classes}</span></div>
          <ProgressBar value={Math.round((questionIndex + (submitted ? 1 : 0)) / quiz.questions.length * 100)} label={`Question ${questionIndex + 1} of ${quiz.questions.length}`} color={quiz.color}/>
          <article className="question-card"><span className="question-number">QUESTION {String(questionIndex + 1).padStart(2, '0')}</span><h2>{question.q}</h2><div className="answer-grid">{question.options.map((option, index) => { const chosen = selected === index; const correct = submitted && index === question.answer; const wrong = submitted && chosen && index !== question.answer; return <button key={option} type="button" disabled={submitted} className={`${chosen ? 'selected' : ''} ${correct ? 'correct' : ''} ${wrong ? 'wrong' : ''}`} onClick={() => setSelected(index)}><span>{String.fromCharCode(65 + index)}</span><strong>{option}</strong>{correct && <CheckCircle2/>}{wrong && <CircleX/>}</button>; })}</div>
            {submitted && <div className={`answer-feedback ${selected === question.answer ? 'correct' : 'wrong'}`}>{selected === question.answer ? <CheckCircle2/> : <CircleX/>}<div><strong>{selected === question.answer ? 'That’s correct!' : `Not quite. The answer is ${question.options[question.answer]}.`}</strong><p>{question.explanation}</p></div></div>}
            <div className="question-actions"><span>{selected === null ? 'Select one answer to continue.' : submitted ? 'Read the explanation, then continue.' : 'Ready to check your choice?'}</span>{!submitted ? <button className="button button-primary" type="button" disabled={selected === null} onClick={submit}>Submit answer <Check/></button> : <button className="button button-primary" type="button" onClick={next}>{questionIndex === quiz.questions.length - 1 ? 'View my score' : 'Next question'} <ArrowRight/></button>}</div>
          </article>
        </div>}
      </div></section>
    </>
  );
}
