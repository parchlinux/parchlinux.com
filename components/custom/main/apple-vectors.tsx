import React from "react";

export function BtrfsSnapshotsVector() {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      className="w-full h-auto"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="btrfs-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#40E0D0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#40E0D0" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Back layer (Snapshot t-2) */}
      <rect
        x="76"
        y="34"
        width="208"
        height="112"
        rx="14"
        fill="currentColor"
        fillOpacity="0.04"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1.2"
      />

      {/* Middle layer (Snapshot t-1) */}
      <rect
        x="62"
        y="52"
        width="208"
        height="112"
        rx="14"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.2"
      />

      {/* Front active layer */}
      <rect
        x="48"
        y="70"
        width="208"
        height="112"
        rx="14"
        fill="url(#btrfs-glow)"
        stroke="#40E0D0"
        strokeOpacity="0.75"
        strokeWidth="1.5"
      />

      {/* Minimal OS window dots & timeline bars inside front layer */}
      <circle cx="68" cy="88" r="3" fill="#40E0D0" />
      <circle cx="80" cy="88" r="3" fill="currentColor" fillOpacity="0.25" />
      <circle cx="92" cy="88" r="3" fill="currentColor" fillOpacity="0.25" />

      <rect x="66" y="108" width="112" height="8" rx="4" fill="#40E0D0" fillOpacity="0.55" />
      <rect x="66" y="126" width="164" height="6" rx="3" fill="currentColor" fillOpacity="0.18" />
      <rect x="66" y="140" width="132" height="6" rx="3" fill="currentColor" fillOpacity="0.12" />

      {/* Rollback arc */}
      <path
        d="M286 64 C312 64, 312 134, 272 134"
        stroke="#40E0D0"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <path
        d="M278 128 L270 134 L278 140"
        stroke="#40E0D0"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ParchStoreVector() {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      className="w-full h-auto"
      aria-hidden="true"
    >
      {/* Source nodes (Arch, AUR, Flathub, .deb) */}
      {[
        { y: 42, label: "Arch" },
        { y: 86, label: "AUR" },
        { y: 130, label: "Flatpak" },
        { y: 174, label: ".deb" },
      ].map((node) => (
        <g key={node.label}>
          <rect
            x="40"
            y={node.y - 14}
            width="76"
            height="28"
            rx="8"
            fill="currentColor"
            fillOpacity="0.05"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <text
            x="78"
            y={node.y + 4}
            textAnchor="middle"
            className="fill-current opacity-70 font-mono text-[10px]"
          >
            {node.label}
          </text>
          <path
            d={`M116 ${node.y} C164 ${node.y}, 172 110, 214 110`}
            stroke="#40E0D0"
            strokeOpacity="0.45"
            strokeWidth="1.3"
          />
        </g>
      ))}

      {/* Unified ParchStore hub */}
      <rect
        x="214"
        y="62"
        width="106"
        height="96"
        rx="18"
        fill="#40E0D0"
        fillOpacity="0.1"
        stroke="#40E0D0"
        strokeOpacity="0.8"
        strokeWidth="1.5"
      />
      <rect
        x="234"
        y="84"
        width="66"
        height="34"
        rx="8"
        fill="#40E0D0"
        fillOpacity="0.22"
      />
      <circle cx="267" cy="101" r="7" fill="#40E0D0" />
      <rect x="234" y="128" width="66" height="6" rx="3" fill="currentColor" fillOpacity="0.35" />
      <rect x="246" y="140" width="42" height="5" rx="2.5" fill="currentColor" fillOpacity="0.18" />
    </svg>
  );
}

export function DesktopHardwareVector() {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      className="w-full h-auto"
      aria-hidden="true"
    >
      {/* Minimalist Apple-style display bezel */}
      <rect
        x="52"
        y="28"
        width="256"
        height="148"
        rx="14"
        fill="currentColor"
        fillOpacity="0.04"
        stroke="currentColor"
        strokeOpacity="0.26"
        strokeWidth="1.5"
      />

      {/* Screen inner area */}
      <rect
        x="62"
        y="38"
        width="236"
        height="128"
        rx="8"
        fill="currentColor"
        fillOpacity="0.06"
      />

      {/* Floating OS window */}
      <rect
        x="86"
        y="54"
        width="136"
        height="84"
        rx="8"
        fill="#40E0D0"
        fillOpacity="0.08"
        stroke="#40E0D0"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
      <circle cx="98" cy="66" r="2.5" fill="#40E0D0" />
      <circle cx="107" cy="66" r="2.5" fill="currentColor" fillOpacity="0.28" />
      <rect x="98" y="80" width="72" height="6" rx="3" fill="#40E0D0" fillOpacity="0.55" />
      <rect x="98" y="94" width="108" height="5" rx="2.5" fill="currentColor" fillOpacity="0.2" />
      <rect x="98" y="105" width="90" height="5" rx="2.5" fill="currentColor" fillOpacity="0.14" />

      {/* Secondary docked panel */}
      <rect
        x="232"
        y="68"
        width="52"
        height="70"
        rx="8"
        fill="currentColor"
        fillOpacity="0.07"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1"
      />

      {/* Bottom dock */}
      <rect
        x="116"
        y="150"
        width="128"
        height="10"
        rx="5"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <circle cx="152" cy="155" r="2.5" fill="#40E0D0" />
      <circle cx="168" cy="155" r="2.5" fill="currentColor" fillOpacity="0.4" />
      <circle cx="184" cy="155" r="2.5" fill="currentColor" fillOpacity="0.4" />
      <circle cx="200" cy="155" r="2.5" fill="currentColor" fillOpacity="0.4" />

      {/* Laptop base / stand */}
      <path
        d="M36 184 H324 C324 190, 318 194, 310 194 H50 C42 194, 36 190, 36 184 Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.2"
      />
      <rect x="156" y="184" width="48" height="3" rx="1.5" fill="#40E0D0" fillOpacity="0.7" />
    </svg>
  );
}
