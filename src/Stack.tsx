import { useReducedMotion } from "motion/react";
import { CodeXml, Database, Server } from "lucide-react";

const plate =
  "M-193 -7 L-14 -98 Q0 -105 14 -98 L193 -7 Q207 0 193 7 L14 98 Q0 105 -14 98 L-193 7 Q-207 0 -193 -7";
const traces = Array.from(
  { length: 5 },
  (_, i) => `M${42 + i * 22} ${21 - i * 11} l65 33 v${32 + i * 16} l155 78`,
);
export function Stack() {
  const reduced = useReducedMotion();
  return (
    <svg
      viewBox="0 0 610 560"
      className="diagram"
      role="img"
      aria-label="Data travelling between frontend, backend and database layers"
    >
      <defs>
        <linearGradient id="surface" x2="1" y2=".7">
          <stop stopColor="#354046" />
          <stop offset=".55" stopColor="#161c20" />
          <stop offset="1" stopColor="#242e33" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#819095" />
          <stop offset=".48" stopColor="#30393d" />
          <stop offset=".5" stopColor="#bcc9c9" />
          <stop offset=".54" stopColor="#526166" />
          <stop offset="1" stopColor="#354045" />
        </linearGradient>
        <radialGradient id="green">
          <stop stopColor="#dafa91" />
          <stop offset="1" stopColor="#9ef33d" />
        </radialGradient>
        <filter id="blur" x="-60%" y="-100%" width="220%" height="300%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <pattern id="grid" width="36" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M0 9 18 0 36 9 18 18Z"
            fill="none"
            stroke="#adc4cb"
            strokeOpacity=".14"
            strokeWidth=".7"
          />
        </pattern>
      </defs>
      <g transform="translate(305 385)">
        {[1, -1].map((side) =>
          [1, -1].map((dir) => (
            <g key={side + ":" + dir} transform={`scale(${side} ${dir})`}>
              {traces.map((d, i) => (
                <g key={d}>
                  <path d={d} fill="none" stroke="#434f48" />
                  {!reduced && (
                    <path
                      d={d}
                      fill="none"
                      stroke="#bbff61"
                      strokeWidth="2"
                      strokeDasharray="18 510"
                    >
                      <animate
                        attributeName="stroke-dashoffset"
                        from="528"
                        to="0"
                        dur="4s"
                        begin={-i * 0.73 + "s"}
                        repeatCount="indefinite"
                      />
                    </path>
                  )}
                </g>
              ))}
            </g>
          )),
        )}
      </g>
      <g className="float">
        {[Database, Server, CodeXml].map((Icon, i) => {
          const y = 385 - i * 113,
            lit = i === 1;
          return (
            <g transform={`translate(305 ${y})`} key={i}>
              {lit && (
                <path
                  d={plate}
                  fill="#afff44"
                  filter="url(#blur)"
                  opacity=".65"
                />
              )}
              {[17, 14, 10, 6, 2, 0].map((h) => (
                <path
                  key={h}
                  transform={`translate(0 ${h})`}
                  d={plate}
                  fill={
                    h
                      ? lit
                        ? "#86c635"
                        : "#12181a"
                      : lit
                        ? "url(#green)"
                        : "url(#surface)"
                  }
                  stroke={lit ? "#d2ff77" : "url(#edge)"}
                  strokeWidth={h === 0 ? 1.6 : 0.8}
                />
              ))}
              <path d={plate} fill="url(#grid)" />
              <path
                d={plate}
                transform="scale(.89)"
                stroke={lit ? "#699e2a" : "#879599"}
                strokeOpacity=".6"
                strokeDasharray="3 5"
                fill="none"
              />
              {i === 2 && (
                <g transform="scale(1 .62) rotate(-27)">
                  <Icon
                    x="-63"
                    y="-63"
                    width="126"
                    height="126"
                    strokeWidth="2.4"
                    color="#bdff60"
                  />
                </g>
              )}
              {[0, 1, 2].map((n) => (
                <circle
                  key={n}
                  cx={130 + n * 10}
                  cy={48 - n * 5}
                  r="2"
                  fill={lit ? "#344413" : "#bbff61"}
                />
              ))}
              <g
                transform={
                  i === 1 ? "scale(-1 1)" : i === 0 ? "translate(0 67)" : ""
                }
              >
                <path d="M144 -37 L185 -69 H286" fill="none" stroke="#889487" />
                <circle cx="144" cy="-37" r="4" fill="#bcff65" />
                <g transform={i === 1 ? "translate(470 0) scale(-1 1)" : ""}>
                  <Icon x={188} y={-95} size={16} color="#beff66" />
                  <text
                    x="212"
                    y="-82"
                    fill="#eef4ef"
                    fontSize="13"
                    fontFamily="monospace"
                  >
                    {["DATABASE", "BACKEND", "FRONTEND"][i]}
                  </text>
                </g>
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
