export default function SectionHeading({ eyebrow, title, description, align = 'center', action }) {
  return (
    <div className={`section-heading align-${align}`}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}
