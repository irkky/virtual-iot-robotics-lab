import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ComponentIllustration from './ComponentIllustration';

export default function ComponentCard({ component }) {
  return (
    <article className="component-card">
      <div className="component-visual" style={{ '--card-accent': component.color }}><span className="class-tag">Classes {component.classes}</span><ComponentIllustration type={component.icon} color={component.color} label={`${component.name} illustration`} /></div>
      <div className="component-card-body">
        <span className="mini-label">{component.shortName}</span>
        <h3>{component.name}</h3>
        <p>{component.description}</p>
        <div className="component-does"><CheckCircle2 size={16}/><span>{component.does}</span></div>
        <Link className="text-link" to={`/components/${component.id}`}>Explore component <ArrowRight size={17}/></Link>
      </div>
    </article>
  );
}
