const networkNodes: [number, number][] = [
  [42, 454], [126, 330], [196, 500], [280, 390], [344, 220],
  [426, 345], [510, 155], [594, 415], [682, 280], [758, 500],
  [842, 352], [916, 180], [1004, 420], [1088, 260], [1174, 488],
  [1262, 330], [1360, 170], [1440, 410], [224, 120], [738, 82],
];

export function NetworkHeroVisual() {
  return (
    <div className="network-hero" aria-hidden="true">
      <svg className="network-hero-svg" viewBox="0 0 1440 680" fill="none" preserveAspectRatio="none">
        <g className="network-lines">
          <path d="M-40 500L42 454L126 330L196 500L280 390L344 220L426 345L510 155L594 415L682 280L758 500L842 352L916 180L1004 420L1088 260L1174 488L1262 330L1360 170L1480 410" />
          <path d="M-20 240L126 330L224 120L344 220L426 345L510 155L682 280L738 82L916 180L1088 260L1262 330L1360 170L1470 220" />
          <path d="M42 454L196 500L280 390L426 345L594 415L758 500L842 352L1004 420L1174 488L1262 330L1440 410" />
          <path d="M224 120L280 390L510 155L594 415L738 82L842 352L916 180L1004 420L1088 260L1174 488" />
          <path d="M126 330L344 220L510 155L682 280L916 180L1088 260L1360 170" />
          <path d="M196 500L426 345L682 280L842 352L1088 260L1262 330L1440 410" />
        </g>

        <g className="network-nodes">
          {networkNodes.map(([cx, cy], index) => (
            <g className={`network-node network-node-${index + 1}`} key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r={index % 4 === 0 ? 8 : 5} className="network-node-halo" />
              <circle cx={cx} cy={cy} r={index % 4 === 0 ? 3.5 : 2.5} />
            </g>
          ))}
        </g>

        <g className="network-packets">
          <circle r="3"><animateMotion dur="11s" repeatCount="indefinite" path="M-40 500L42 454L126 330L196 500L280 390L344 220L426 345L510 155L594 415L682 280L758 500L842 352L916 180L1004 420L1088 260L1174 488L1262 330L1360 170L1480 410" /></circle>
          <circle r="2.5"><animateMotion dur="14s" begin="-4s" repeatCount="indefinite" path="M-20 240L126 330L224 120L344 220L426 345L510 155L682 280L738 82L916 180L1088 260L1262 330L1360 170L1470 220" /></circle>
          <circle r="2"><animateMotion dur="16s" begin="-9s" repeatCount="indefinite" path="M42 454L196 500L280 390L426 345L594 415L758 500L842 352L1004 420L1174 488L1262 330L1440 410" /></circle>
        </g>
      </svg>
    </div>
  );
}
