/** The drone seen from above: four propeller rings, body and camera (DESIGN.md, Shapes). */
export function DroneSymbol({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="52" cy="12" r="9" />
        <circle cx="12" cy="52" r="9" />
        <circle cx="52" cy="52" r="9" />
        <path d="M19 19L26 26M45 19L38 26M19 45L26 38M45 45L38 38" />
        <rect x="24" y="24" width="16" height="16" rx="5" />
      </g>
      <circle cx="32" cy="32" r="4.4" fill="currentColor" />
    </svg>
  );
}
