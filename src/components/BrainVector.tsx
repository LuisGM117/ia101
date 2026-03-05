const BrainVector = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 300 300"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="strongGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
          </feMerge>
        </filter>
        <filter id="sparkGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <style>{`
          @keyframes nodePulse {
            0%, 100% { opacity: 0.6; r: var(--base-r); }
            50% { opacity: 1; r: calc(var(--base-r) + 1.5px); }
          }
          .node-pulse {
            animation: nodePulse var(--duration) ease-in-out infinite;
            animation-delay: var(--delay);
          }

          @keyframes sparkFloat {
            0% { opacity: 0; transform: translate(0, 0) scale(1); }
            15% { opacity: 1; }
            100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(0); }
          }
          .spark {
            animation: sparkFloat var(--spark-dur) ease-out infinite;
            animation-delay: var(--spark-delay);
          }

          @keyframes signalTravel {
            0% { stroke-dashoffset: 100; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { stroke-dashoffset: 0; opacity: 0; }
          }
          .signal-line {
            stroke-dasharray: 8 92;
            stroke-dashoffset: 100;
            animation: signalTravel var(--sig-dur) ease-in-out infinite;
            animation-delay: var(--sig-delay);
          }
        `}</style>
      </defs>

      {/* Ambient glow behind brain */}
      <ellipse cx="150" cy="140" rx="90" ry="85" fill="hsl(var(--primary))" filter="url(#softGlow)" opacity="0.15" />

      {/* Brain outline - left hemisphere */}
      <path
        d="M150 35 C120 35 95 45 78 62 C60 80 50 105 50 130 C50 148 55 165 65 178 C58 190 54 203 58 216 C62 232 78 245 100 252 C112 256 128 258 150 258"
        stroke="hsl(var(--primary))"
        strokeWidth="2.5"
        strokeLinecap="round"
        filter="url(#glow)"
        className="animate-pulse"
        style={{ animationDuration: '5s' }}
      />

      {/* Brain outline - right hemisphere */}
      <path
        d="M150 35 C180 35 205 45 222 62 C240 80 250 105 250 130 C250 148 245 165 235 178 C242 190 246 203 242 216 C238 232 222 245 200 252 C188 256 172 258 150 258"
        stroke="hsl(var(--primary))"
        strokeWidth="2.5"
        strokeLinecap="round"
        filter="url(#glow)"
        className="animate-pulse"
        style={{ animationDuration: '5s' }}
      />

      {/* Center division */}
      <path d="M150 42 L150 252" stroke="hsl(var(--primary))" strokeWidth="1.2" strokeLinecap="round" filter="url(#glow)" opacity="0.4" strokeDasharray="4 6" />

      {/* Left hemisphere folds */}
      <path d="M68 80 Q90 68 110 80 Q128 92 135 110" stroke="hsl(var(--primary))" strokeWidth="1.8" strokeLinecap="round" filter="url(#glow)" opacity="0.75" />
      <path d="M58 115 Q82 100 105 115 Q125 130 132 150" stroke="hsl(var(--primary))" strokeWidth="1.8" strokeLinecap="round" filter="url(#glow)" opacity="0.75" />
      <path d="M62 155 Q85 140 108 155 Q128 168 135 185" stroke="hsl(var(--primary))" strokeWidth="1.8" strokeLinecap="round" filter="url(#glow)" opacity="0.75" />
      <path d="M72 195 Q92 182 112 195 Q130 208 138 225" stroke="hsl(var(--primary))" strokeWidth="1.8" strokeLinecap="round" filter="url(#glow)" opacity="0.6" />

      {/* Right hemisphere folds */}
      <path d="M232 80 Q210 68 190 80 Q172 92 165 110" stroke="hsl(var(--primary))" strokeWidth="1.8" strokeLinecap="round" filter="url(#glow)" opacity="0.75" />
      <path d="M242 115 Q218 100 195 115 Q175 130 168 150" stroke="hsl(var(--primary))" strokeWidth="1.8" strokeLinecap="round" filter="url(#glow)" opacity="0.75" />
      <path d="M238 155 Q215 140 192 155 Q172 168 165 185" stroke="hsl(var(--primary))" strokeWidth="1.8" strokeLinecap="round" filter="url(#glow)" opacity="0.75" />
      <path d="M228 195 Q208 182 188 195 Q170 208 162 225" stroke="hsl(var(--primary))" strokeWidth="1.8" strokeLinecap="round" filter="url(#glow)" opacity="0.6" />

      {/* Secondary detail folds */}
      <path d="M75 95 Q88 88 100 95" stroke="hsl(var(--primary))" strokeWidth="1" strokeLinecap="round" filter="url(#glow)" opacity="0.4" />
      <path d="M65 135 Q80 128 95 135" stroke="hsl(var(--primary))" strokeWidth="1" strokeLinecap="round" filter="url(#glow)" opacity="0.4" />
      <path d="M70 175 Q85 168 100 175" stroke="hsl(var(--primary))" strokeWidth="1" strokeLinecap="round" filter="url(#glow)" opacity="0.4" />
      <path d="M225 95 Q212 88 200 95" stroke="hsl(var(--primary))" strokeWidth="1" strokeLinecap="round" filter="url(#glow)" opacity="0.4" />
      <path d="M235 135 Q220 128 205 135" stroke="hsl(var(--primary))" strokeWidth="1" strokeLinecap="round" filter="url(#glow)" opacity="0.4" />
      <path d="M230 175 Q215 168 200 175" stroke="hsl(var(--primary))" strokeWidth="1" strokeLinecap="round" filter="url(#glow)" opacity="0.4" />

      {/* ===== ELECTRIC SIGNAL LINES ===== */}
      {/* Cross-hemisphere signals */}
      <line x1="85" y1="75" x2="150" y2="60" stroke="hsl(var(--primary))" strokeWidth="2" filter="url(#strongGlow)" className="signal-line" style={{ '--sig-dur': '2.5s', '--sig-delay': '0s' } as React.CSSProperties} />
      <line x1="215" y1="75" x2="150" y2="60" stroke="hsl(var(--primary))" strokeWidth="2" filter="url(#strongGlow)" className="signal-line" style={{ '--sig-dur': '2.5s', '--sig-delay': '0.3s' } as React.CSSProperties} />
      <line x1="70" y1="115" x2="150" y2="110" stroke="hsl(var(--primary))" strokeWidth="2" filter="url(#strongGlow)" className="signal-line" style={{ '--sig-dur': '3.0s', '--sig-delay': '0.8s' } as React.CSSProperties} />
      <line x1="230" y1="115" x2="150" y2="110" stroke="hsl(var(--primary))" strokeWidth="2" filter="url(#strongGlow)" className="signal-line" style={{ '--sig-dur': '3.0s', '--sig-delay': '1.1s' } as React.CSSProperties} />
      <line x1="78" y1="155" x2="150" y2="160" stroke="hsl(var(--primary))" strokeWidth="2" filter="url(#strongGlow)" className="signal-line" style={{ '--sig-dur': '2.8s', '--sig-delay': '1.6s' } as React.CSSProperties} />
      <line x1="222" y1="155" x2="150" y2="160" stroke="hsl(var(--primary))" strokeWidth="2" filter="url(#strongGlow)" className="signal-line" style={{ '--sig-dur': '2.8s', '--sig-delay': '1.9s' } as React.CSSProperties} />
      <line x1="90" y1="195" x2="150" y2="210" stroke="hsl(var(--primary))" strokeWidth="2" filter="url(#strongGlow)" className="signal-line" style={{ '--sig-dur': '3.2s', '--sig-delay': '2.4s' } as React.CSSProperties} />
      <line x1="210" y1="195" x2="150" y2="210" stroke="hsl(var(--primary))" strokeWidth="2" filter="url(#strongGlow)" className="signal-line" style={{ '--sig-dur': '3.2s', '--sig-delay': '2.7s' } as React.CSSProperties} />

      {/* Diagonal signals */}
      <line x1="85" y1="75" x2="115" y2="170" stroke="hsl(var(--primary))" strokeWidth="1.5" filter="url(#strongGlow)" className="signal-line" style={{ '--sig-dur': '4.0s', '--sig-delay': '0.5s' } as React.CSSProperties} />
      <line x1="215" y1="75" x2="185" y2="170" stroke="hsl(var(--primary))" strokeWidth="1.5" filter="url(#strongGlow)" className="signal-line" style={{ '--sig-dur': '4.0s', '--sig-delay': '1.5s' } as React.CSSProperties} />
      <line x1="105" y1="90" x2="150" y2="160" stroke="hsl(var(--primary))" strokeWidth="1.5" filter="url(#strongGlow)" className="signal-line" style={{ '--sig-dur': '3.5s', '--sig-delay': '2.0s' } as React.CSSProperties} />
      <line x1="195" y1="90" x2="150" y2="160" stroke="hsl(var(--primary))" strokeWidth="1.5" filter="url(#strongGlow)" className="signal-line" style={{ '--sig-dur': '3.5s', '--sig-delay': '3.0s' } as React.CSSProperties} />

      {/* Static dim connection lines (background) */}
      <line x1="85" y1="75" x2="150" y2="60" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.2" />
      <line x1="215" y1="75" x2="150" y2="60" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.2" />
      <line x1="70" y1="115" x2="150" y2="110" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.2" />
      <line x1="230" y1="115" x2="150" y2="110" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.2" />
      <line x1="78" y1="155" x2="150" y2="160" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.2" />
      <line x1="222" y1="155" x2="150" y2="160" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.2" />
      <line x1="90" y1="195" x2="150" y2="210" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.2" />
      <line x1="210" y1="195" x2="150" y2="210" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.2" />
      <line x1="85" y1="75" x2="115" y2="170" stroke="hsl(var(--primary))" strokeWidth="0.3" opacity="0.15" />
      <line x1="215" y1="75" x2="185" y2="170" stroke="hsl(var(--primary))" strokeWidth="0.3" opacity="0.15" />
      <line x1="105" y1="90" x2="150" y2="160" stroke="hsl(var(--primary))" strokeWidth="0.3" opacity="0.15" />
      <line x1="195" y1="90" x2="150" y2="160" stroke="hsl(var(--primary))" strokeWidth="0.3" opacity="0.15" />

      {/* Neural nodes - left hemisphere (pulsing) */}
      <circle cx="85" cy="75" r="3.5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '3.5px', '--duration': '2.8s', '--delay': '0s' } as React.CSSProperties} />
      <circle cx="70" cy="115" r="3" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '3px', '--duration': '3.4s', '--delay': '0.5s' } as React.CSSProperties} />
      <circle cx="78" cy="155" r="3.5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '3.5px', '--duration': '2.2s', '--delay': '1.1s' } as React.CSSProperties} />
      <circle cx="90" cy="195" r="2.5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '2.5px', '--duration': '3.8s', '--delay': '0.3s' } as React.CSSProperties} />
      <circle cx="105" cy="90" r="2.5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '2.5px', '--duration': '3.1s', '--delay': '1.8s' } as React.CSSProperties} />
      <circle cx="95" cy="135" r="2" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '2px', '--duration': '2.6s', '--delay': '0.7s' } as React.CSSProperties} />
      <circle cx="100" cy="210" r="2" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '2px', '--duration': '4.2s', '--delay': '2.0s' } as React.CSSProperties} />
      <circle cx="115" cy="170" r="2.5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '2.5px', '--duration': '2.9s', '--delay': '1.4s' } as React.CSSProperties} />

      {/* Neural nodes - right hemisphere (pulsing) */}
      <circle cx="215" cy="75" r="3.5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '3.5px', '--duration': '3.2s', '--delay': '0.4s' } as React.CSSProperties} />
      <circle cx="230" cy="115" r="3" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '3px', '--duration': '2.5s', '--delay': '1.2s' } as React.CSSProperties} />
      <circle cx="222" cy="155" r="3.5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '3.5px', '--duration': '3.6s', '--delay': '0.8s' } as React.CSSProperties} />
      <circle cx="210" cy="195" r="2.5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '2.5px', '--duration': '2.3s', '--delay': '1.6s' } as React.CSSProperties} />
      <circle cx="195" cy="90" r="2.5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '2.5px', '--duration': '3.0s', '--delay': '0.2s' } as React.CSSProperties} />
      <circle cx="205" cy="135" r="2" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '2px', '--duration': '3.9s', '--delay': '1.0s' } as React.CSSProperties} />
      <circle cx="200" cy="210" r="2" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '2px', '--duration': '2.7s', '--delay': '2.2s' } as React.CSSProperties} />
      <circle cx="185" cy="170" r="2.5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '2.5px', '--duration': '3.3s', '--delay': '0.6s' } as React.CSSProperties} />

      {/* Center nodes (pulsing) */}
      <circle cx="150" cy="60" r="4" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '4px', '--duration': '2.0s', '--delay': '0s' } as React.CSSProperties} />
      <circle cx="150" cy="110" r="5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '5px', '--duration': '2.4s', '--delay': '0.6s' } as React.CSSProperties} />
      <circle cx="150" cy="160" r="4.5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '4.5px', '--duration': '2.8s', '--delay': '1.2s' } as React.CSSProperties} />
      <circle cx="150" cy="210" r="3.5" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '3.5px', '--duration': '3.2s', '--delay': '1.8s' } as React.CSSProperties} />

      {/* ===== ENERGY SPARK PARTICLES ===== */}
      {/* Sparks emanating from top */}
      <circle cx="150" cy="35" r="1.5" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '-20px', '--dy': '-25px', '--spark-dur': '2.5s', '--spark-delay': '0s' } as React.CSSProperties} />
      <circle cx="150" cy="35" r="1" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '15px', '--dy': '-30px', '--spark-dur': '3.0s', '--spark-delay': '0.8s' } as React.CSSProperties} />
      <circle cx="150" cy="35" r="1.2" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '0px', '--dy': '-28px', '--spark-dur': '2.8s', '--spark-delay': '1.5s' } as React.CSSProperties} />

      {/* Sparks from left hemisphere */}
      <circle cx="50" cy="130" r="1.2" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '-25px', '--dy': '-10px', '--spark-dur': '3.2s', '--spark-delay': '0.3s' } as React.CSSProperties} />
      <circle cx="55" cy="100" r="1" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '-28px', '--dy': '-15px', '--spark-dur': '2.6s', '--spark-delay': '1.2s' } as React.CSSProperties} />
      <circle cx="60" cy="170" r="1.3" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '-22px', '--dy': '8px', '--spark-dur': '3.5s', '--spark-delay': '2.0s' } as React.CSSProperties} />
      <circle cx="45" cy="145" r="0.8" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '-30px', '--dy': '5px', '--spark-dur': '2.9s', '--spark-delay': '0.6s' } as React.CSSProperties} />

      {/* Sparks from right hemisphere */}
      <circle cx="250" cy="130" r="1.2" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '25px', '--dy': '-10px', '--spark-dur': '3.2s', '--spark-delay': '0.5s' } as React.CSSProperties} />
      <circle cx="245" cy="100" r="1" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '28px', '--dy': '-15px', '--spark-dur': '2.6s', '--spark-delay': '1.8s' } as React.CSSProperties} />
      <circle cx="240" cy="170" r="1.3" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '22px', '--dy': '8px', '--spark-dur': '3.5s', '--spark-delay': '1.0s' } as React.CSSProperties} />
      <circle cx="255" cy="145" r="0.8" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '30px', '--dy': '5px', '--spark-dur': '2.9s', '--spark-delay': '2.4s' } as React.CSSProperties} />

      {/* Sparks from center nodes */}
      <circle cx="150" cy="60" r="1" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '-12px', '--dy': '-20px', '--spark-dur': '2.2s', '--spark-delay': '0.4s' } as React.CSSProperties} />
      <circle cx="150" cy="60" r="0.8" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '14px', '--dy': '-18px', '--spark-dur': '2.7s', '--spark-delay': '1.6s' } as React.CSSProperties} />
      <circle cx="150" cy="110" r="1.2" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '-18px', '--dy': '-12px', '--spark-dur': '3.1s', '--spark-delay': '0.9s' } as React.CSSProperties} />
      <circle cx="150" cy="110" r="0.9" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '16px', '--dy': '10px', '--spark-dur': '2.4s', '--spark-delay': '2.1s' } as React.CSSProperties} />

      {/* Sparks from bottom / brainstem */}
      <circle cx="150" cy="258" r="1" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '-10px', '--dy': '20px', '--spark-dur': '2.3s', '--spark-delay': '0.7s' } as React.CSSProperties} />
      <circle cx="150" cy="258" r="1.2" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '12px', '--dy': '22px', '--spark-dur': '2.8s', '--spark-delay': '1.4s' } as React.CSSProperties} />
      <circle cx="150" cy="258" r="0.8" fill="hsl(var(--primary))" filter="url(#sparkGlow)" className="spark" style={{ '--dx': '0px', '--dy': '25px', '--spark-dur': '3.3s', '--spark-delay': '2.5s' } as React.CSSProperties} />

      {/* Circuit stem / brainstem */}
      <path
        d="M150 258 L150 275 M142 268 L158 268"
        stroke="hsl(var(--primary))"
        strokeWidth="2"
        strokeLinecap="round"
        filter="url(#glow)"
      />
      <circle cx="150" cy="280" r="4" fill="hsl(var(--primary))" filter="url(#strongGlow)" className="node-pulse" style={{ '--base-r': '4px', '--duration': '1.8s', '--delay': '0s' } as React.CSSProperties} />

      {/* Small electric sparks decoration */}
      <path d="M130 50 L132 45 L128 48 L131 43" stroke="hsl(var(--primary))" strokeWidth="0.8" opacity="0.5" filter="url(#strongGlow)" />
      <path d="M170 50 L168 45 L172 48 L169 43" stroke="hsl(var(--primary))" strokeWidth="0.8" opacity="0.5" filter="url(#strongGlow)" />
    </svg>
  );
};

export default BrainVector;
