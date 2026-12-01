/** A bundled brand logo; `dark` is the brand's white version, shown on the dark theme. */
export function TechLogo({ light, dark }) {
  return (
    <span className="tech-logo">
      <img
        src={light}
        alt=""
        className={`tech-logo__img${dark ? ' tech-logo__img--light' : ''}`}
        decoding="async"
        draggable="false"
      />
      {dark && (
        <img src={dark} alt="" className="tech-logo__img tech-logo__img--dark" decoding="async" draggable="false" />
      )}
    </span>
  );
}

/** Gradient tile for concepts that have no brand logo (RAG, NLP, ...). */
export function ConceptTile({ icon: Icon, from, to }) {
  return (
    <span className="tech-concept" style={{ '--tile-from': from, '--tile-to': to }}>
      <Icon strokeWidth={2.25} aria-hidden="true" />
    </span>
  );
}
