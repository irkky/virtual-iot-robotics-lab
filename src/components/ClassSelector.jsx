import { Check, GraduationCap } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

export default function ClassSelector({ compact = false }) {
  const { progress, selectClass } = useProgress();
  return (
    <div className={`class-selector ${compact ? 'compact' : ''}`}>
      {!compact && <div className="selector-intro"><span className="selector-icon"><GraduationCap /></span><div><h3>Choose your class</h3><p>We’ll highlight the best activities for you. You can still explore everything.</p></div></div>}
      <div className="class-buttons" role="group" aria-label="Select your school class">
        {Array.from({ length: 9 }, (_, index) => index + 1).map((classNumber) => (
          <button key={classNumber} type="button" className={progress.selectedClass === classNumber ? 'selected' : ''} onClick={() => selectClass(classNumber)} aria-pressed={progress.selectedClass === classNumber}>
            {progress.selectedClass === classNumber && <Check size={13}/>}<span>{compact ? '' : 'Class '}{classNumber}</span>
          </button>
        ))}
      </div>
      {!compact && <div className="level-legend"><span><i className="dot dot-yellow"/>Junior · 1–3</span><span><i className="dot dot-teal"/>Intermediate · 4–6</span><span><i className="dot dot-purple"/>Advanced Beginner · 7–9</span></div>}
    </div>
  );
}
