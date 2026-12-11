import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, MapPin, Settings2, Sparkles } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import ComponentIllustration from '../components/ComponentIllustration';
import { electronicComponents, getComponentById } from '../data/components';

export default function ComponentDetails() {
  const { componentId } = useParams();
  const component = getComponentById(componentId);
  if (!component) return <Navigate to="/components" replace />;
  const currentIndex = electronicComponents.findIndex((item) => item.id === component.id);
  const next = electronicComponents[(currentIndex + 1) % electronicComponents.length];

  return (
    <section className="section details-page"><div className="container">
      <Link className="back-link" to="/components"><ArrowLeft size={17}/> Back to component library</Link>
      <div className="component-detail-hero" style={{ '--detail-color': component.color }}>
        <div className="detail-illustration"><span className="class-tag">Suitable for Classes {component.classes}</span><ComponentIllustration type={component.icon} color={component.color} label={`${component.name} illustration`}/></div>
        <div className="detail-intro"><span className="eyebrow">{component.shortName}</span><h1>{component.name}</h1><p>{component.description}</p><div className="detail-callout"><CheckCircle2/><div><small>What it does</small><strong>{component.does}</strong></div></div></div>
      </div>
      <div className="detail-info-grid">
        <article className="info-card"><span className="info-icon blue"><Settings2/></span><h2>How it works</h2><p>{component.principle}</p></article>
        <article className="info-card"><span className="info-icon purple"><MapPin/></span><h2>Where it is used</h2><p>{component.used}</p></article>
        <article className="info-card"><span className="info-icon yellow"><Sparkles/></span><h2>Example applications</h2><ul>{component.applications.map((application) => <li key={application}><CheckCircle2/>{application}</li>)}</ul></article>
      </div>
      <div className="fact-banner"><Lightbulb/><div><span>Bright fact</span><p>{component.fact}</p></div></div>
      <div className="detail-actions"><Link className="button button-soft" to="/components"><ArrowLeft size={17}/> Browse all components</Link><Link className="button button-primary" to={`/components/${next.id}`}>Next: {next.name} <ArrowRight size={17}/></Link></div>
    </div></section>
  );
}
