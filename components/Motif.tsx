export function Motif({ i }: { i: number }) {
  return (
    <svg
      viewBox="0 0 300 112"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      {i === 0 ? (
        <>
          {Array.from({ length: 9 }, (_, j) => (
            <path
              key={j}
              d={`M5 ${8 + j * 12} H60 C130 ${8 + j * 12} 110 56 175 56 H286`}
            />
          ))}
          <circle cx="176" cy="56" r="9" fill="#ffd467" />
          <circle cx="285" cy="56" r="6" fill="currentColor" />
        </>
      ) : i === 1 ? (
        Array.from({ length: 12 }, (_, j) => (
          <rect
            key={j}
            x={6 + 24 * j}
            y={9 + j * 3.4}
            width="16"
            height={94 - j * 6.8}
            rx="8"
            fill={j > 7 ? 'currentColor' : 'none'}
          />
        ))
      ) : (
        Array.from({ length: 10 }, (_, j) => (
          <ellipse
            key={j}
            cx={68 + j * 18}
            cy="56"
            rx={49 - j * 4}
            ry={49 - j * 4}
            fill={j === 9 ? 'currentColor' : 'none'}
          />
        ))
      )}
    </svg>
  );
}
