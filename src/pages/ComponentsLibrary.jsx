import { Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import ComponentCard from '../components/ComponentCard';
import PageHero from '../components/PageHero';
import { electronicComponents } from '../data/components';
import { useProgress } from '../context/ProgressContext';

export default function ComponentsLibrary() {
  const { progress } = useProgress();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const filtered = useMemo(() => electronicComponents.filter((component) => {
    const matchesQuery = `${component.name} ${component.shortName} ${component.description}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === 'all' || (filter === 'recommended' ? component.minClass <= progress.selectedClass : component.minClass >= Number(filter));
    return matchesQuery && matchesFilter;
  }), [query, filter, progress.selectedClass]);

  return (
    <>
      <PageHero eyebrow="Component library" title="Meet the building blocks of technology" description="Tap any part to discover what it does, how it works, and where you might find it." tone="teal"><div className="hero-component-mini" aria-hidden="true"><span/><span/><span/></div></PageHero>
      <section className="section library-section"><div className="container">
        <div className="library-toolbar">
          <label className="search-box"><Search size={19}/><span className="sr-only">Search components</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search LEDs, sensors, motors…" /></label>
          <label className="select-box"><SlidersHorizontal size={18}/><span className="sr-only">Filter components</span><select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All components</option><option value="recommended">Good for Class {progress.selectedClass}</option><option value="4">Classes 4+ concepts</option><option value="7">Classes 7+ concepts</option></select></label>
        </div>
        <div className="results-line"><strong>{filtered.length} components</strong><span>Lightweight illustrations work offline</span></div>
        {filtered.length ? <div className="component-grid">{filtered.map((component) => <ComponentCard component={component} key={component.id}/>)}</div> : <div className="empty-state"><Search/><h2>No matching component</h2><p>Try a shorter word or show all components.</p><button className="button button-primary" type="button" onClick={() => { setQuery(''); setFilter('all'); }}>Clear filters</button></div>}
      </div></section>
    </>
  );
}
