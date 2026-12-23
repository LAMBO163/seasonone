/** Loading skeleton for offer cards. Shown only while real data is loading. */
export default function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-row">
        <span className="skeleton skeleton--pill" />
        <span className="skeleton skeleton--pill skeleton--short" />
      </div>
      <span className="skeleton skeleton--title" />
      <span className="skeleton skeleton--line" />
      <span className="skeleton skeleton--line" />
      <span className="skeleton skeleton--line skeleton--two-thirds" />
      <span className="skeleton skeleton--button" />
    </div>
  )
}
