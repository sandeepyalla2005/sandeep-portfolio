/**
 * Light-editorial SVG visual diagrams strictly matching the 3 resume projects:
 *  01. Skill Sense AI (+25% recommendations, 100+ test cases, +15% model performance)
 *  02. AI-Based Visa Approval Prediction System (10,000+ apps, +30% accuracy, 50-60% faster)
 *  03. MetroFlowNet (Adaptive Feature Fusion + Automated OD Matrix Generation)
 */

export function SkillSenseWorkspaceSVG() {
  return (
    <svg
      viewBox="0 0 640 380"
      className="h-full w-full"
      fill="none"
      role="img"
      aria-label="Skill Sense AI — AI-Powered Skill Analysis Platform diagram"
    >
      <rect width="640" height="380" fill="#F8F9FC" />
      <g stroke="#E2E6F0" strokeWidth="1">
        <line x1="0" y1="76" x2="640" y2="76" />
        <line x1="0" y1="190" x2="640" y2="190" />
        <line x1="0" y1="304" x2="640" y2="304" />
        <line x1="214" y1="0" x2="214" y2="380" />
        <line x1="426" y1="0" x2="426" y2="380" />
      </g>

      <rect x="28" y="24" width="584" height="332" rx="18" fill="#FFFFFF" stroke="#DFE3EC" strokeWidth="1.2" />
      <rect x="28" y="24" width="584" height="40" rx="18" fill="#F3F5FA" />
      <rect x="28" y="46" width="584" height="18" fill="#F3F5FA" />
      <line x1="28" y1="64" x2="612" y2="64" stroke="#E2E6F0" />
      <circle cx="50" cy="44" r="4.5" fill="#2563EB" />
      <circle cx="66" cy="44" r="4.5" fill="#7C3AED" />
      <text x="86" y="48" fill="#4E5566" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        skill_sense_ai / ml_pipeline
      </text>
      <rect x="498" y="34" width="96" height="20" rx="10" fill="#EFF4FF" stroke="#BFDBFE" />
      <text x="546" y="47.5" textAnchor="middle" fill="#1D4ED8" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
        REACT + PYTHON
      </text>

      {/* Left: Structured Data Pipeline */}
      <text x="54" y="96" fill="#111318" fontFamily="Space Grotesk, sans-serif" fontSize="13.5" fontWeight="700">
        Structured Data Pipeline
      </text>
      {[
        { label: 'INPUT PARSING', width: 158, fill: '#2563EB', y: 128 },
        { label: 'FEATURE ENGINEERING', width: 176, fill: '#7C3AED', y: 184 },
        { label: 'RECOMMENDATION ENGINE', width: 190, fill: '#111318', y: 240 },
      ].map((row) => (
        <g key={row.label}>
          <text x="54" y={row.y - 8} fill="#646B7D" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="600">
            {row.label}
          </text>
          <rect x="54" y={row.y} width="224" height="12" rx="6" fill="#EEF1F7" />
          <rect x="54" y={row.y} width={row.width} height="12" rx="6" fill={row.fill} />
        </g>
      ))}

      <rect x="54" y="288" width="142" height="34" rx="17" fill="#EFF4FF" stroke="#BFDBFE" />
      <text x="125" y="309" textAnchor="middle" fill="#1D4ED8" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
        100+ TEST CASES
      </text>

      {/* Connectors */}
      <g stroke="#2563EB" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.6">
        <path d="M278 134 C314 134, 316 144, 354 144" />
        <path d="M278 190 L354 190" />
        <path d="M278 246 C314 246, 316 266, 354 266" />
      </g>

      {/* Right: Verified Resume Metric Cards */}
      <rect x="354" y="88" width="232" height="114" rx="14" fill="#FAF9F7" stroke="#BFDBFE" strokeWidth="1.2" />
      <text x="374" y="114" fill="#1D4ED8" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
        RECOMMENDATION QUALITY
      </text>
      <text x="374" y="164" fill="#111318" fontFamily="Space Grotesk, sans-serif" fontSize="42" fontWeight="700">
        +25%
      </text>
      <polyline points="492,164 510,152 528,154 544,134 566,120" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="566" cy="120" r="4" fill="#2563EB" />
      <text x="374" y="186" fill="#646B7D" fontFamily="Inter, sans-serif" fontSize="9.5">
        Python &amp; Machine Learning
      </text>

      <rect x="354" y="218" width="232" height="114" rx="14" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="1.2" />
      <text x="374" y="244" fill="#7C3AED" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
        MODEL PERFORMANCE
      </text>
      <text x="374" y="294" fill="#111318" fontFamily="Space Grotesk, sans-serif" fontSize="42" fontWeight="700">
        +15%
      </text>
      <g fill="#7C3AED">
        <rect x="502" y="290" width="10" height="22" rx="3" fillOpacity="0.32" />
        <rect x="520" y="278" width="10" height="34" rx="3" fillOpacity="0.52" />
        <rect x="538" y="264" width="10" height="48" rx="3" fillOpacity="0.76" />
        <rect x="556" y="248" width="10" height="64" rx="3" />
      </g>
      <text x="374" y="316" fill="#646B7D" fontFamily="Inter, sans-serif" fontSize="9.5">
        Via feature engineering
      </text>
    </svg>
  );
}

export function VisaDashboardSVG() {
  return (
    <svg
      viewBox="0 0 640 380"
      className="h-full w-full"
      fill="none"
      role="img"
      aria-label="AI-Based Visa Approval Prediction System diagram"
    >
      <rect width="640" height="380" fill="#F8F9FC" />
      <g stroke="#E2E6F0" strokeWidth="1">
        <line x1="0" y1="76" x2="640" y2="76" />
        <line x1="0" y1="190" x2="640" y2="190" />
        <line x1="0" y1="304" x2="640" y2="304" />
        <line x1="214" y1="0" x2="214" y2="380" />
        <line x1="426" y1="0" x2="426" y2="380" />
      </g>

      <rect x="28" y="24" width="584" height="332" rx="18" fill="#FFFFFF" stroke="#DFE3EC" strokeWidth="1.2" />
      <rect x="28" y="24" width="584" height="40" rx="18" fill="#F3F5FA" />
      <rect x="28" y="46" width="584" height="18" fill="#F3F5FA" />
      <line x1="28" y1="64" x2="612" y2="64" stroke="#E2E6F0" />
      <circle cx="50" cy="44" r="4.5" fill="#7C3AED" />
      <circle cx="66" cy="44" r="4.5" fill="#2563EB" />
      <text x="86" y="48" fill="#4E5566" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        visa_prediction / workflow_automation
      </text>
      <rect x="488" y="34" width="106" height="20" rx="10" fill="#F5F3FF" stroke="#DDD6FE" />
      <text x="541" y="47.5" textAnchor="middle" fill="#7C3AED" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
        10,000+ APPS
      </text>

      {/* Left Card */}
      <rect x="52" y="88" width="236" height="244" rx="14" fill="#FAF9F7" stroke="#E2E0D8" />
      <text x="74" y="128" fill="#111318" fontFamily="Space Grotesk, sans-serif" fontSize="34" fontWeight="700">
        10,000+
      </text>
      <text x="74" y="148" fill="#646B7D" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="600">
        APPLICATIONS HANDLED
      </text>

      <rect x="74" y="176" width="190" height="11" rx="5.5" fill="#E6E9F0" />
      <rect x="74" y="176" width="152" height="11" rx="5.5" fill="#2563EB" />
      <text x="74" y="204" fill="#272B36" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="600">
        DATA ACCURACY · +30%
      </text>

      <rect x="74" y="224" width="190" height="11" rx="5.5" fill="#E6E9F0" />
      <rect x="74" y="224" width="166" height="11" rx="5.5" fill="#7C3AED" />
      <text x="74" y="252" fill="#272B36" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="600">
        AUTO DOCUMENT VERIFICATION
      </text>

      <rect x="74" y="278" width="142" height="28" rx="14" fill="#EFF4FF" stroke="#BFDBFE" />
      <text x="145" y="295.5" textAnchor="middle" fill="#1D4ED8" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
        REAL-TIME TRACKING
      </text>

      {/* Connector arrows */}
      <g stroke="#2563EB" strokeWidth="1.6" strokeDasharray="4 4" strokeOpacity="0.6">
        <path d="M288 182 L352 182" />
        <path d="M288 230 L352 210" />
      </g>

      {/* Right Ring: 50-60% Faster */}
      <rect x="352" y="88" width="234" height="244" rx="14" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="1.2" />
      <circle cx="469" cy="196" r="74" stroke="#EEF1F7" strokeWidth="14" />
      <circle
        cx="469"
        cy="196"
        r="74"
        stroke="#2563EB"
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray="465"
        strokeDashoffset="198"
        transform="rotate(-90 469 196)"
      />
      <text x="469" y="192" textAnchor="middle" fill="#111318" fontFamily="Space Grotesk, sans-serif" fontSize="24" fontWeight="700">
        50–60%
      </text>
      <text x="469" y="213" textAnchor="middle" fill="#7C3AED" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
        TIME REDUCED
      </text>
      <text x="469" y="304" textAnchor="middle" fill="#646B7D" fontFamily="Inter, sans-serif" fontSize="10">
        Streamlined data validation
      </text>
    </svg>
  );
}

export function MetroFlowWorkspaceSVG() {
  return (
    <svg
      viewBox="0 0 640 380"
      className="h-full w-full"
      fill="none"
      role="img"
      aria-label="MetroFlowNet — Adaptive Multi-Feature Fusion for OD Passenger Flow Prediction"
    >
      <rect width="640" height="380" fill="#F5F4F0" />
      <rect x="28" y="24" width="584" height="332" rx="18" fill="#FFFFFF" stroke="#E2E0D8" strokeWidth="1.2" />
      <rect x="28" y="24" width="584" height="40" rx="18" fill="#FAF9F7" />
      <rect x="28" y="46" width="584" height="18" fill="#FAF9F7" />
      <line x1="28" y1="64" x2="612" y2="64" stroke="#E2E0D8" />
      <rect x="46" y="35" width="96" height="18" rx="9" fill="#EFF4FF" stroke="#BFDBFE" />
      <text x="94" y="47.5" textAnchor="middle" fill="#1D4ED8" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
        METRO TRANSIT
      </text>
      <text x="158" y="48" fill="#4E5566" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        metroflownet / adaptive_fusion
      </text>

      {/* Curved OD Flow arcs */}
      <g fill="none">
        <path d="M168 134 C224 134, 240 198, 286 206" stroke="#2563EB" strokeWidth="2" strokeOpacity="0.65" />
        <path d="M168 206 L286 206" stroke="#7C3AED" strokeWidth="2" strokeOpacity="0.7" />
        <path d="M168 278 C224 278, 240 214, 286 206" stroke="#111318" strokeWidth="1.6" strokeDasharray="4 4" strokeOpacity="0.5" />
        <path d="M398 206 C428 182, 438 148, 464 148" stroke="#2563EB" strokeWidth="2" strokeOpacity="0.65" />
        <path d="M398 206 C428 232, 438 268, 464 268" stroke="#7C3AED" strokeWidth="2" strokeOpacity="0.65" />
      </g>

      {/* Left Feature Inputs */}
      {[
        { y: 134, label: 'TEMPORAL', color: '#2563EB', bg: '#EFF4FF', stroke: '#BFDBFE' },
        { y: 206, label: 'SPATIAL', color: '#7C3AED', bg: '#F5F3FF', stroke: '#DDD6FE' },
        { y: 278, label: 'CONTEXTUAL', color: '#111318', bg: '#FAF9F7', stroke: '#E2E0D8' },
      ].map((feat) => (
        <g key={feat.label}>
          <rect x="48" y={feat.y - 20} width="120" height="40" rx="20" fill={feat.bg} stroke={feat.stroke} strokeWidth="1.3" />
          <circle cx="68" cy={feat.y} r="4.5" fill={feat.color} />
          <text x="116" y={feat.y + 3.5} textAnchor="middle" fill="#111318" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
            {feat.label}
          </text>
        </g>
      ))}

      {/* Center Fusion Hub */}
      <circle cx="342" cy="206" r="58" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
      <circle cx="342" cy="206" r="46" fill="#EFF4FF" stroke="#BFDBFE" strokeDasharray="4 4" />
      <text x="342" y="198" textAnchor="middle" fill="#111318" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="700">
        ADAPTIVE
      </text>
      <text x="342" y="213" textAnchor="middle" fill="#1D4ED8" fontFamily="Space Grotesk, sans-serif" fontSize="11.5" fontWeight="700">
        FUSION
      </text>
      <text x="342" y="228" textAnchor="middle" fill="#646B7D" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600">
        NETWORK
      </text>

      {/* Top Right: OD Matrix Heatmap */}
      <rect x="464" y="88" width="124" height="106" rx="14" fill="#FAF9F7" stroke="#E2E0D8" />
      <text x="480" y="110" fill="#111318" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
        OD MATRIX
      </text>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const intensity = [
            [0.9, 0.35, 0.18, 0.48],
            [0.42, 0.85, 0.62, 0.24],
            [0.16, 0.56, 0.92, 0.45],
            [0.6, 0.28, 0.4, 0.78],
          ][r][c];
          const fill = (r + c) % 2 === 0 ? '#2563EB' : '#7C3AED';
          return (
            <rect
              key={`${r}-${c}`}
              x={480 + c * 24}
              y={122 + r * 15}
              width="20"
              height="11"
              rx="2.5"
              fill={fill}
              fillOpacity={intensity}
            />
          );
        })
      )}

      {/* Bottom Right: Flow Forecast */}
      <rect x="464" y="214" width="124" height="114" rx="14" fill="#F5F3FF" stroke="#DDD6FE" />
      <text x="480" y="236" fill="#7C3AED" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
        FLOW FORECAST
      </text>
      <polyline
        points="480,294 496,282 512,286 528,262 544,268 560,248 574,254"
        stroke="#2563EB"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="480" y="312" fill="#646B7D" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
        Smart-card pipeline
      </text>
    </svg>
  );
}
