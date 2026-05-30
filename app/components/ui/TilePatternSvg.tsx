"use client";
import React from "react";
import { TilePattern } from "@/types";

interface TilePatternProps {
  pattern: TilePattern | null;
  size?: number;
  className?: string;
}

export const TilePatternSvg: React.FC<TilePatternProps> = ({
  pattern,
  size = 60,
  className = "",
}) => {
  const bg = "#f0e8d0";

  const renderPattern = () => {
    switch (pattern) {
      case "ocean-wave":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 60 60"
            className={className}
          >
            <rect width="60" height="60" fill="#e8eef8" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <path
                  d={`M0 ${8 + i * 11} Q7.5 ${4 + i * 11} 15 ${8 + i * 11} Q22.5 ${12 + i * 11} 30 ${8 + i * 11} Q37.5 ${4 + i * 11} 45 ${8 + i * 11} Q52.5 ${12 + i * 11} 60 ${8 + i * 11}`}
                  fill="none"
                  stroke="#2a5fa8"
                  strokeWidth="2.2"
                />
                <path
                  d={`M0 ${12 + i * 11} Q7.5 ${8 + i * 11} 15 ${12 + i * 11} Q22.5 ${16 + i * 11} 30 ${12 + i * 11} Q37.5 ${8 + i * 11} 45 ${12 + i * 11} Q52.5 ${16 + i * 11} 60 ${12 + i * 11}`}
                  fill="none"
                  stroke="#4a8fc8"
                  strokeWidth="1.5"
                  opacity="0.7"
                />
              </g>
            ))}
          </svg>
        );

      case "forest-fern":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 60 60"
            className={className}
          >
            <rect width="60" height="60" fill="#e8f0d8" />
            {[
              { x: 15, y: 30, r: -30 },
              { x: 45, y: 30, r: 150 },
            ].map((fern, fi) => (
              <g key={fi} transform={`translate(${fern.x},${fern.y}) rotate(${fern.r})`}>
                <line x1="0" y1="0" x2="0" y2="-22" stroke="#3a7d44" strokeWidth="1.5" />
                {[-5, -9, -13, -17].map((y, i) => (
                  <React.Fragment key={i}>
                    <ellipse cx="-6" cy={y} rx="5" ry="2.5" fill="#3a7d44" transform="rotate(-30,-6,0)" />
                    <ellipse cx="6" cy={y} rx="5" ry="2.5" fill="#5a9d64" transform="rotate(30,6,0)" />
                  </React.Fragment>
                ))}
              </g>
            ))}
          </svg>
        );

      case "terracotta-dot":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 60 60"
            className={className}
          >
            <rect width="60" height="60" fill="#f5e8d5" />
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3].map((col) => (
                <circle
                  key={`${row}-${col}`}
                  cx={7.5 + col * 15}
                  cy={7.5 + row * 15}
                  r="5.5"
                  fill="#c4622d"
                />
              ))
            )}
          </svg>
        );

      case "yellow-star":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 60 60"
            className={className}
          >
            <rect width="60" height="60" fill="#f8f0d8" />
            {[
              { cx: 15, cy: 15, r: 11 },
              { cx: 45, cy: 15, r: 11 },
              { cx: 15, cy: 45, r: 11 },
              { cx: 45, cy: 45, r: 11 },
              { cx: 30, cy: 30, r: 9 },
            ].map((star, si) => (
              <polygon
                key={si}
                points={createStarPoints(star.cx, star.cy, star.r, star.r * 0.4, 6)}
                fill="#d4a017"
              />
            ))}
          </svg>
        );

      case "blue-cross":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 60 60"
            className={className}
          >
            <rect width="60" height="60" fill="#dce8f5" />
            {[0, 1].map((row) =>
              [0, 1].map((col) => (
                <g key={`${row}-${col}`} transform={`translate(${col * 30},${row * 30})`}>
                  <rect x="11" y="3" width="8" height="24" rx="3" fill="#1e5fa0" />
                  <rect x="3" y="11" width="24" height="8" rx="3" fill="#1e5fa0" />
                  <circle cx="15" cy="15" r="4" fill="#4a8fd0" />
                </g>
              ))
            )}
          </svg>
        );

      case "red-flower":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 60 60"
            className={className}
          >
            <rect width="60" height="60" fill="#fce8e0" />
            {[
              { cx: 15, cy: 15 },
              { cx: 45, cy: 15 },
              { cx: 15, cy: 45 },
              { cx: 45, cy: 45 },
              { cx: 30, cy: 30 },
            ].map((flower, fi) => (
              <g key={fi}>
                {[0, 60, 120, 180, 240, 300].map((angle) => (
                  <ellipse
                    key={angle}
                    cx={flower.cx + Math.cos((angle * Math.PI) / 180) * 7}
                    cy={flower.cy + Math.sin((angle * Math.PI) / 180) * 7}
                    rx="4"
                    ry="2.5"
                    fill="#c0392b"
                    transform={`rotate(${angle},${flower.cx + Math.cos((angle * Math.PI) / 180) * 7},${flower.cy + Math.sin((angle * Math.PI) / 180) * 7})`}
                  />
                ))}
                <circle cx={flower.cx} cy={flower.cy} r="3" fill="#e8a020" />
              </g>
            ))}
          </svg>
        );

      case "teal-bird":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 60 60"
            className={className}
          >
            <rect width="60" height="60" fill="#e0f0ec" />
            {[
              { x: 15, y: 20 },
              { x: 45, y: 40 },
            ].map((bird, bi) => (
              <g key={bi} transform={`translate(${bird.x},${bird.y})`}>
                <path d="M0,0 Q5,-8 10,0" stroke="#1a8080" strokeWidth="2" fill="none" />
                <path d="M0,0 Q5,8 10,0" stroke="#1a8080" strokeWidth="2" fill="none" />
                <circle cx="5" cy="0" r="4" fill="#1a8080" />
                <circle cx="7" cy="-1" r="1" fill="white" />
                <path d="M5,4 Q3,10 2,14" stroke="#1a8080" strokeWidth="1.5" fill="none" />
                <path d="M5,14 L3,18 M5,14 L7,18" stroke="#1a8080" strokeWidth="1.2" fill="none" />
              </g>
            ))}
          </svg>
        );

      case "gold-diamond":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 60 60"
            className={className}
          >
            <rect width="60" height="60" fill="#faf0dc" />
            {[
              { cx: 30, cy: 30, size: 18 },
              { cx: 0, cy: 0, size: 10 },
              { cx: 60, cy: 0, size: 10 },
              { cx: 0, cy: 60, size: 10 },
              { cx: 60, cy: 60, size: 10 },
            ].map((d, di) => (
              <polygon
                key={di}
                points={`${d.cx},${d.cy - d.size} ${d.cx + d.size},${d.cy} ${d.cx},${d.cy + d.size} ${d.cx - d.size},${d.cy}`}
                fill="none"
                stroke="#b8860b"
                strokeWidth="2"
              />
            ))}
            <polygon
              points="30,14 36,24 30,34 24,24"
              fill="#d4a017"
              opacity="0.5"
            />
          </svg>
        );

      default:
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 60 60"
            className={className}
          >
            <rect width="60" height="60" fill={bg} />
            <line x1="0" y1="0" x2="60" y2="60" stroke="#d0c8b0" strokeWidth="1" />
            <line x1="60" y1="0" x2="0" y2="60" stroke="#d0c8b0" strokeWidth="1" />
          </svg>
        );
    }
  };

  return renderPattern();
};

function createStarPoints(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  points: number
): string {
  const result: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    
    // .toFixed(2) prevents floating-point mismatches between server and client
    const x = (cx + r * Math.cos(angle)).toFixed(2);
    const y = (cy + r * Math.sin(angle)).toFixed(2);
    
    result.push(`${x},${y}`);
  }
  return result.join(" ");
}

export default TilePatternSvg;
