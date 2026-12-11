export default function PageHero({ eyebrow, title, description, children, tone = 'blue' }) {
  return (
    <section className={`page-hero page-hero-${tone}`}>
      <div className="container page-hero-inner">
        <div>
          {eyebrow && <span className="eyebrow eyebrow-light">{eyebrow}</span>}
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {children && <div className="page-hero-extra">{children}</div>}
      </div>
    </section>
  );
}
