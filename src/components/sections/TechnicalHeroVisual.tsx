export function TechnicalHeroVisual() {
  return (
    <div className="technical-hero" aria-label="Abstract modular technology system illustration" role="img">
      <div className="technical-hero-frame" aria-hidden="true">
        <span className="frame-label frame-label-top">SPUDBLOCKS / SYSTEM 01</span>
        <span className="frame-label frame-label-bottom">INTELLIGENCE · ENGINEERING · SECURITY</span>
        <svg
          className="technical-system"
          viewBox="0 0 620 620"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="hero-panel-blue" x1="122" y1="95" x2="470" y2="500" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2589F5" stopOpacity="0.95" />
              <stop offset="1" stopColor="#7135F5" stopOpacity="0.78" />
            </linearGradient>
            <linearGradient id="hero-panel-edge" x1="196" y1="112" x2="476" y2="522" gradientUnits="userSpaceOnUse">
              <stop stopColor="#AFCFFF" stopOpacity="0.78" />
              <stop offset="1" stopColor="#7135F5" stopOpacity="0.2" />
            </linearGradient>
            <filter id="hero-soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
          </defs>

          <ellipse cx="322" cy="514" rx="215" ry="215" fill="#2589F5" fillOpacity="0.12" filter="url(#hero-soft-shadow)" />

          <g className="system-orbits">
            <ellipse cx="310" cy="310" rx="235" ry="115" transform="rotate(-18 310 310)" stroke="#9EC9FF" strokeOpacity="0.14" strokeWidth="1" />
            <ellipse cx="310" cy="310" rx="188" ry="188" stroke="#9EC9FF" strokeOpacity="0.10" strokeWidth="1" strokeDasharray="5 12" />
          </g>

          <g className="connection-network">
            <path d="M98 375H168L218 325H282" stroke="#2589F5" strokeOpacity="0.5" strokeWidth="2" />
            <path d="M522 217H452L402 267H338" stroke="#7135F5" strokeOpacity="0.58" strokeWidth="2" />
            <path d="M310 112V178L348 216V280" stroke="#AFCFFF" strokeOpacity="0.44" strokeWidth="2" />
            <path d="M348 398V462L290 520" stroke="#9EC9FF" strokeOpacity="0.38" strokeWidth="2" />
            <circle cx="98" cy="375" r="7" fill="#09182D" stroke="#2589F5" strokeWidth="3" />
            <circle cx="522" cy="217" r="7" fill="#09182D" stroke="#7135F5" strokeWidth="3" />
            <circle cx="310" cy="112" r="7" fill="#09182D" stroke="#AFCFFF" strokeWidth="3" />
            <circle cx="290" cy="520" r="7" fill="#09182D" stroke="#9EC9FF" strokeWidth="3" />
          </g>

          <g className="system-core">
            <path d="M216 276L310 222L404 276V404L310 458L216 404V276Z" fill="#09182D" stroke="url(#hero-panel-edge)" strokeWidth="2" />
            <path d="M216 276L310 330V458L216 404V276Z" fill="#2589F5" fillOpacity="0.14" stroke="#2589F5" strokeOpacity="0.42" />
            <path d="M404 276L310 330V458L404 404V276Z" fill="#7135F5" fillOpacity="0.16" stroke="#7135F5" strokeOpacity="0.42" />
            <path d="M216 276L310 222L404 276L310 330L216 276Z" fill="url(#hero-panel-blue)" fillOpacity="0.72" />
            <path d="M310 330V458" stroke="#FFFFFF" strokeOpacity="0.24" />
            <path d="M216 276L310 330L404 276" stroke="#FFFFFF" strokeOpacity="0.26" />

            <rect x="282" y="300" width="56" height="56" rx="8" transform="rotate(45 310 328)" fill="#09182D" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2" />
            <circle cx="310" cy="328" r="9" fill="url(#hero-panel-blue)" />
          </g>

          <g className="system-module module-one">
            <path d="M126 220L220 166L258 188V288L164 342L126 320V220Z" fill="#09182D" fillOpacity="0.92" stroke="#2589F5" strokeOpacity="0.5" />
            <path d="M126 220L220 274L258 252V188L220 166L126 220Z" fill="#2589F5" fillOpacity="0.2" />
            <path d="M164 342V278L258 252" stroke="#AFCFFF" strokeOpacity="0.28" />
          </g>

          <g className="system-module module-two">
            <path d="M362 178L456 124L494 146V246L400 300L362 278V178Z" fill="#09182D" fillOpacity="0.92" stroke="#7135F5" strokeOpacity="0.52" />
            <path d="M362 178L456 232L494 210V146L456 124L362 178Z" fill="#7135F5" fillOpacity="0.18" />
            <path d="M400 300V236L494 210" stroke="#C6B4FF" strokeOpacity="0.28" />
          </g>

          <g className="system-module module-three">
            <path d="M360 402L454 348L492 370V470L398 524L360 502V402Z" fill="#09182D" fillOpacity="0.92" stroke="#2589F5" strokeOpacity="0.38" />
            <path d="M360 402L454 456L492 434V370L454 348L360 402Z" fill="#2589F5" fillOpacity="0.12" />
          </g>

          <g className="network-pulses">
            <circle cx="218" cy="325" r="4" fill="#2589F5" />
            <circle cx="402" cy="267" r="4" fill="#7135F5" />
            <circle cx="348" cy="398" r="4" fill="#AFCFFF" />
          </g>
        </svg>
        <div className="technical-status" aria-hidden="true">
          <span><i /> Systems</span>
          <span><i /> Engineering</span>
          <span><i /> Security</span>
        </div>
      </div>
    </div>
  );
}
