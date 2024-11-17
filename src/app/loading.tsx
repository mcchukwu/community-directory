export default function Loading() {
  return (
    <main id="main-content" tabIndex={-1}>
      <h1>Community Directory</h1>
      <p className="sr-only">Loading resources</p>
      <ul className="card-grid" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, index) => (
          <li key={index} className="card skeleton-card">
            <span className="skeleton skeleton-category" />
            <span className="skeleton skeleton-title" />
            <span className="skeleton skeleton-line" />
            <span className="skeleton skeleton-line" />
            <span className="skeleton skeleton-line short" />
          </li>
        ))}
      </ul>
    </main>
  );
}
