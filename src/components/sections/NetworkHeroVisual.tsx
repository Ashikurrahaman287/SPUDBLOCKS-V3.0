export function NetworkHeroVisual() {
  return (
    <div className="network-hero" role="img" aria-label="Interconnected blockchain infrastructure network">
      <svg className="network-hero-svg" viewBox="0 0 1440 680" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="chain-accent" x1="0" y1="0" x2="1440" y2="680" gradientUnits="userSpaceOnUse">
            <stop stopColor="#111111" stopOpacity="0.9" />
            <stop offset="0.72" stopColor="#4A4A4A" stopOpacity="0.58" />
            <stop offset="1" stopColor="#7135F5" stopOpacity="0.22" />
          </linearGradient>
          <filter id="chain-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        <g className="network-grid">
          {[0,80,160,240,320,400,480,560,640,720,800,880,960,1040,1120,1200,1280,1360].map((x) => (
            <path key={`v-${x}`} d={`M${x} 0V680`} />
          ))}
          {[80,160,240,320,400,480,560,640].map((y) => (
            <path key={`h-${y}`} d={`M0 ${y}H1440`} />
          ))}
        </g>

        <g className="network-lines">
          <path d="M-80 520L130 390L330 470L520 318L735 408L920 248L1125 352L1520 174" />
          <path d="M-50 610L180 470L410 550L620 390L820 490L1040 320L1250 420L1510 260" />
          <path d="M40 210L250 310L440 170L650 276L860 120L1060 224L1260 105L1490 204" />
          <path d="M220 680L250 310L520 318L620 390L735 408L920 248L1040 320L1125 352L1260 105" />
          <path d="M130 390L440 170L735 408L1060 224L1260 420" />
        </g>

        <g className="chain-network">
          <g className="chain-link chain-link-one" transform="translate(210 420) rotate(-18)">
            <rect x="-98" y="-38" width="196" height="76" rx="38" /><rect x="-78" y="-20" width="156" height="40" rx="20" /><path d="M-78 0H78" />
          </g>
          <g className="chain-link chain-link-two" transform="translate(520 330) rotate(-8)">
            <rect x="-112" y="-42" width="224" height="84" rx="42" /><rect x="-88" y="-22" width="176" height="44" rx="22" /><path d="M-88 0H88" />
          </g>
          <g className="chain-link chain-link-three" transform="translate(830 260) rotate(-16)">
            <rect x="-108" y="-40" width="216" height="80" rx="40" /><rect x="-84" y="-20" width="168" height="40" rx="20" /><path d="M-84 0H84" />
          </g>
          <g className="chain-link chain-link-four" transform="translate(1115 330) rotate(-24)">
            <rect x="-118" y="-44" width="236" height="88" rx="44" /><rect x="-92" y="-22" width="184" height="44" rx="22" /><path d="M-92 0H92" />
          </g>
        </g>

        <g className="network-nodes">
          {[[130,390],[330,470],[520,318],[735,408],[920,248],[1125,352],[250,310],[620,390],[1060,224],[1260,420]].map(([cx, cy], index) => (
            <g className={`network-node network-node-${index + 1}`} key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="12" className="network-node-halo" /><circle cx={cx} cy={cy} r="4" />
            </g>
          ))}
        </g>

        <g className="network-packets">
          <circle r="3"><animateMotion dur="7.5s" repeatCount="indefinite" path="M-80 520L130 390L330 470L520 318L735 408L920 248L1125 352L1520 174" /></circle>
          <circle r="2.5"><animateMotion dur="8.8s" begin="-3s" repeatCount="indefinite" path="M-50 610L180 470L410 550L620 390L820 490L1040 320L1250 420L1510 260" /></circle>
          <circle r="2.5"><animateMotion dur="9.4s" begin="-5s" repeatCount="indefinite" path="M40 210L250 310L440 170L650 276L860 120L1060 224L1260 105L1490 204" /></circle>
        </g>
      </svg>
    </div>
  );
}
