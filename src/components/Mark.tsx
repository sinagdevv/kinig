// Kinig mark: an open ear, with the patient's message held at its centre.

export function Mark({ size = 32, animate = false }: { size?: number; animate?: boolean }) {
  return (
    <svg
      className={`mark${animate ? " mark-animate" : ""}`}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="mark-ear"
        pathLength={1}
        d="M15.5 39C10 34 8.5 26 10.5 19.5 13.5 10 23.5 5.5 31.5 9c7.5 3.3 10.4 12 7 19-2.2 4.6-6.8 5.8-7.6 10.4-.9 5-6.4 7.4-10.1 3.8"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        className="mark-fold"
        pathLength={1}
        d="M18.5 23c.6-5.2 7.6-7.7 11.2-3.6 2.4 2.8 1 6.6-2.4 7.4"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle className="mark-dot" cx="22" cy="30.5" r="3.6" fill="var(--ochre)" />
      {animate && (
        <g className="mark-signals" fill="var(--ochre)">
          <circle cx="22" cy="30.5" r="2" style={{ "--dx": "-26px", "--dy": "-14px" } as React.CSSProperties} />
          <circle cx="22" cy="30.5" r="2" style={{ "--dx": "-30px", "--dy": "6px" } as React.CSSProperties} />
          <circle cx="22" cy="30.5" r="2" style={{ "--dx": "-18px", "--dy": "18px" } as React.CSSProperties} />
        </g>
      )}
    </svg>
  );
}
