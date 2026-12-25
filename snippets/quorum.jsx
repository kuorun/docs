export const QuorumCalculator = () => {
  const [total, setTotal] = useState(4);
  const [need, setNeed] = useState(3);
  const required = Math.min(need, total);
  const outages = total - required;
  const dishonest = Math.max(0, 2 * required - total - 1);
  const stepper = (label, value, min, max, set) => (
    <div className="kd-step">
      <span>{label}</span>
      <div>
        <button type="button" aria-label={`Fewer: ${label}`} disabled={value <= min} onClick={() => set(value - 1)}>
          −
        </button>
        <output>{value}</output>
        <button type="button" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => set(value + 1)}>
          +
        </button>
      </div>
    </div>
  );
  return (
    <div className="kd kd-quorum not-prose">
      <div className="kd-controls">
        {stepper("Organizations you trust", total, 1, 9, (n) => {
          setTotal(n);
          setNeed(Math.min(need, n));
        })}
        {stepper("Signatures you require", required, 1, total, setNeed)}
      </div>
      <div className="kd-dots" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <i key={i} className={i < required ? "kd-full" : ""} />
        ))}
      </div>
      <dl>
        <div>
          <dt>Outages it withstands</dt>
          <dd>{outages}</dd>
        </div>
        <div>
          <dt>Dishonest organizations it withstands</dt>
          <dd>{dishonest}</dd>
        </div>
      </dl>
      {2 * required <= total && (
        <p>
          Two groups without a member in common could each sign a different history, even if all of them are honest. More than half is the minimum.
        </p>
      )}
    </div>
  );
};
