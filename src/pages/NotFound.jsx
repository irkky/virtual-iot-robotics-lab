import { ArrowLeft, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return <section className="not-found"><Bot/><span>404</span><h1>This circuit leads nowhere</h1><p>The page may have moved, but your learning progress is safe.</p><Link className="button button-primary" to="/"><ArrowLeft/> Return home</Link></section>;
}
