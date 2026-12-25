export const Network = () => (
  <div className="kd kd-network not-prose" role="img" aria-label="A log sends its checkpoint to five independent witnesses. Four of them sign and the client, which requires three, accepts it.">
    <div className="kd-box">
      <span className="kd-tag">Your log</span>
      <strong>Checkpoint</strong>
      <code>size 1,042</code>
      <code>root T1X2Gdkh…</code>
    </div>
    <span className="kd-arrow" />
    <ul className="kd-list">
      {["W01", "W02", "W03", "W04", "W05"].map((name, i) => (
        <li key={name} className={i === 3 ? "kd-off" : ""}>
          <span className="kd-dot" />
          <code>{name}</code>
          <span>{i === 3 ? "no answer" : "signed"}</span>
        </li>
      ))}
    </ul>
    <span className="kd-arrow" />
    <div className="kd-box kd-strong">
      <span className="kd-tag">Your client</span>
      <strong>4 signatures</strong>
      <code>required 3</code>
      <code>accepted</code>
    </div>
  </div>
);

export const Histories = () => (
  <div className="kd kd-histories not-prose" role="img" aria-label="A dishonest log shows one history to Ana and another one to Leo. A witness that already signed the first refuses the second.">
    <div className="kd-box">
      <span className="kd-tag">What Ana receives</span>
      <strong>Size 8</strong>
      <code>root a41c…</code>
      <span className="kd-state kd-ok">Cosigned</span>
    </div>
    <div className="kd-box">
      <span className="kd-tag">What Leo receives</span>
      <strong>Size 8</strong>
      <code>root 7be9…</code>
      <span className="kd-state kd-bad">Refused, and kept as evidence</span>
    </div>
  </div>
);

export const Volumes = () => (
  <div className="kd kd-volumes not-prose" role="img" aria-label="A witness keeps its state, its guard and its keys in three separate places.">
    <div className="kd-box">
      <span className="kd-tag">Volume</span>
      <strong>state</strong>
      <span>The last checkpoint accepted, with its cosignatures</span>
    </div>
    <div className="kd-box">
      <span className="kd-tag">Volume</span>
      <strong>guard</strong>
      <span>The marker that says which checkpoint is the last one</span>
    </div>
    <div className="kd-box">
      <span className="kd-tag">HSM, KMS or directory</span>
      <strong>keys</strong>
      <span>Ed25519 and ML-DSA-44, read only for the service</span>
    </div>
  </div>
);

export const Gateway = () => (
  <div className="kd kd-chain not-prose" role="img" aria-label="Clients reach a TLS proxy, the proxy reaches the gateway and the gateway reaches the witness over mutual TLS.">
    {[
      ["Client", "HTTPS"],
      ["TLS proxy", "HTTP on loopback"],
      ["Gateway", "Mutual TLS"],
      ["Witness", ""],
    ].map(([name, link]) => (
      <div className="kd-link" key={name}>
        <div className="kd-box">
          <strong>{name}</strong>
        </div>
        {link && <span className="kd-wire">{link}</span>}
      </div>
    ))}
  </div>
);
