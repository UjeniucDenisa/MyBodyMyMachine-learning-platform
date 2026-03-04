import React from "react";

const stroke = "#3a3a3a";

function Gear({ x, y, r = 9, fill = "#f15b5b" }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={fill} stroke={stroke} strokeWidth="3" />
      <circle r={r * 0.35} fill="#f6f6f6" stroke={stroke} strokeWidth="2" />
    </g>
  );
}

export function AppLogo({ size = 46 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <rect x="2" y="2" width="60" height="60" rx="10" fill="#bfe3ea" stroke={stroke} strokeWidth="3" />
        <circle cx="32" cy="18" r="10" fill="#f6f6f6" stroke={stroke} strokeWidth="3" />
        <path d="M18 52c4-12 24-12 28 0" fill="#f6f6f6" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        <path d="M26 34c2 3 4 5 6 6 2-1 4-3 6-6" fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        <Gear x={26} y={40} r={7} fill="#f15b5b" />
        <Gear x={32} y={44} r={8} fill="#5fb4c2" />
        <Gear x={39} y={40} r={6} fill="#f1c75b" />
      </svg>
      <div className="logoText">
        <div className="logoTitle">My body, my machine</div>
      </div>
    </div>
  );
}

export function IconLungs() {
  return (
    <svg width="120" height="120" viewBox="0 0 140 140">
      <rect x="10" y="10" width="120" height="120" rx="18" fill="rgba(255,255,255,0.28)" />
      <path d="M70 30v30" stroke={stroke} strokeWidth="6" strokeLinecap="round" />
      <path d="M70 60c-10-12-30-16-38 4-9 22 5 50 26 46 8-2 12-14 12-28z" fill="#f1c75b" stroke={stroke} strokeWidth="5" />
      <path d="M70 60c10-12 30-16 38 4 9 22-5 50-26 46-8-2-12-14-12-28z" fill="#f1c75b" stroke={stroke} strokeWidth="5" />
      <Gear x={52} y={68} r={9} fill="#5fb4c2" />
      <Gear x={82} y={70} r={10} fill="#f15b5b" />
      <Gear x={68} y={82} r={8} fill="#3b3b3b" />
    </svg>
  );
}

export function IconKidneys() {
  return (
    <svg width="120" height="120" viewBox="0 0 140 140">
      <rect x="10" y="10" width="120" height="120" rx="18" fill="rgba(255,255,255,0.28)" />
      <path d="M48 52c-14 2-22 18-16 36 7 22 25 18 30 6 5-12-2-44-14-42z" fill="#5fb4c2" stroke={stroke} strokeWidth="5" />
      <path d="M92 52c14 2 22 18 16 36-7 22-25 18-30 6-5-12 2-44 14-42z" fill="#5fb4c2" stroke={stroke} strokeWidth="5" />
      <path d="M64 94v14" stroke="#f1c75b" strokeWidth="6" strokeLinecap="round" />
      <path d="M76 94v14" stroke="#f1c75b" strokeWidth="6" strokeLinecap="round" />
      <Gear x={52} y={78} r={10} fill="#f15b5b" />
      <Gear x={90} y={78} r={10} fill="#f15b5b" />
    </svg>
  );
}

export function IconPancreas() {
  return (
    <svg width="120" height="120" viewBox="0 0 140 140">
      <rect x="10" y="10" width="120" height="120" rx="18" fill="rgba(255,255,255,0.28)" />
      <path d="M40 70c18-22 52-22 70-6 6 5 6 15 0 20-18 16-50 16-70 0-6-5-6-10 0-14z" fill="#f1c75b" stroke={stroke} strokeWidth="5" />
      <path d="M110 66c8 2 14 8 14 16s-6 14-14 16" fill="none" stroke="#2e7c8a" strokeWidth="8" strokeLinecap="round" />
      <Gear x={70} y={74} r={9} fill="#f15b5b" />
      <Gear x={86} y={80} r={10} fill="#5fb4c2" />
      <Gear x={56} y={86} r={8} fill="#f1c75b" />
    </svg>
  );
}

export function IconStomach() {
  return (
    <svg width="120" height="120" viewBox="0 0 140 140">
      <rect x="10" y="10" width="120" height="120" rx="18" fill="rgba(255,255,255,0.28)" />
      <path d="M80 40c0 18 16 18 18 34 2 18-10 36-32 36-22 0-32-14-32-30 0-18 16-16 18-30 2-14 0-18 10-18 10 0 18 4 18 8z" fill="#f1c75b" stroke={stroke} strokeWidth="5" />
      <path d="M78 66c-10 2-20 12-20 20" fill="none" stroke="#2e7c8a" strokeWidth="7" strokeLinecap="round" />
      <Gear x={70} y={84} r={10} fill="#5fb4c2" />
      <Gear x={56} y={76} r={8} fill="#3b3b3b" />
    </svg>
  );
}

export function IconBrain() {
  return (
    <svg width="120" height="120" viewBox="0 0 140 140">
      <rect x="10" y="10" width="120" height="120" rx="18" fill="rgba(255,255,255,0.28)" />
      <path d="M48 88c-10-2-14-10-12-20 2-10 10-14 18-12 2-10 12-14 22-10 8-6 20-2 22 10 10-2 18 2 20 12 2 10-2 18-12 20-2 10-12 14-22 10-8 6-20 2-22-10z"
        fill="#f6f6f6" stroke={stroke} strokeWidth="5" />
      <Gear x={60} y={70} r={10} fill="#5fb4c2" />
      <Gear x={80} y={72} r={9} fill="#3b3b3b" />
      <Gear x={70} y={88} r={8} fill="#f15b5b" />
    </svg>
  );
}

export function IconLiver() {
  return (
    <svg width="120" height="120" viewBox="0 0 140 140">
      <rect x="10" y="10" width="120" height="120" rx="18" fill="rgba(255,255,255,0.28)" />
      <path d="M42 78c0-18 14-30 34-30 16 0 28 6 34 16 8 14-2 40-28 40-18 0-40-10-40-26z"
        fill="#f1c75b" stroke={stroke} strokeWidth="5" />
      <path d="M88 60c10 4 16 10 18 18" fill="none" stroke="#2e7c8a" strokeWidth="7" strokeLinecap="round" />
      <Gear x={64} y={70} r={9} fill="#5fb4c2" />
      <Gear x={80} y={78} r={10} fill="#f15b5b" />
    </svg>
  );
}
