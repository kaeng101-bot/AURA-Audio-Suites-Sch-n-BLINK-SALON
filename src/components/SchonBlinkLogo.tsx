import React from "react";

interface SchonBlinkLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function SchonBlinkLogo({ className = "", size = "md" }: SchonBlinkLogoProps) {
  // Color specifications from uploaded image:
  // Schön Green: #0ca367
  // Umlaut Brown: #8c5d2b
  // BLINK SALON Golden Yellow: #dfc578

  const dimensions = {
    sm: {
      outer: "h-11 px-4 py-1.5 rounded-xl",
      logoWidth: "w-28",
      logoHeight: "45",
      titleSize: "text-base",
      subtitleSize: "text-[7.5px] uppercase tracking-[0.22em]"
    },
    md: {
      outer: "h-[68px] px-6 py-2.5 rounded-2xl",
      logoWidth: "w-44",
      logoHeight: "68",
      titleSize: "text-2.5xl",
      subtitleSize: "text-[10px] uppercase tracking-[0.24em]"
    },
    lg: {
      outer: "px-9 py-5 rounded-[28px] shadow-sm",
      logoWidth: "w-64",
      logoHeight: "100",
      titleSize: "text-4xl",
      subtitleSize: "text-sm uppercase tracking-[0.25em]"
    }
  };

  const selected = dimensions[size];

  return (
    <div
      id={`schon-blink-logo-${size}`}
      className={`inline-flex flex-col items-center justify-center bg-[#070908] border border-stone-800 select-none ${selected.outer} ${className}`}
    >
      {/* Whimsical Vector SVG representing Schon curly letters & BLINK SALON layout */}
      <svg
        viewBox="0 0 320 150"
        className={`${selected.logoWidth} h-auto`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Schön curls decoration & letters */}
        <g id="schon-cursive-text">
          {/* S Curl Left Swirl */}
          <path
            d="M 50 65 C 30 75, 20 50, 36 38 C 48 28, 62 45, 50 60 C 35 78, 28 92, 45 100 C 58 106, 75 92, 65 78 C 58 68, 48 70, 48 78 C 48 88, 58 88, 54 94 C 50 100, 38 95, 42 84 C 46 72, 58 65, 62 50 C 66 35, 42 22, 32 36 C 22 50, 35 84, 50 65 Z"
            fill="#0ca367"
          />
          {/* c Curl */}
          <path
            d="M 102 72 C 92 64, 86 78, 88 88 C 90 96, 100 96, 102 85 C 103 76, 96 74, 94 80 C 93 85, 96 88, 95 91 C 94 94, 90 92, 92 84 C 94 72, 106 60, 114 74 C 117 80, 115 88, 108 85 C 102 82, 103 75, 102 72 Z"
            fill="#0ca367"
          />
          {/* h Curl */}
          <path
            d="M 122 45 C 122 35, 132 40, 130 52 C 128 64, 126 82, 126 92 C 126 100, 134 94, 136 84 C 138 74, 142 66, 148 70 C 154 74, 150 86, 146 94 C 142 102, 135 104, 130 96 C 125 88, 122 92, 120 95"
            stroke="#0ca367"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* h Curl swirl cap */}
          <circle cx="122" cy="45" r="4.5" fill="#0ca367" />
          <circle cx="150" cy="95" r="3.5" fill="#0ca367" />

          {/* ö - Letter O with beautiful decorative umlaut */}
          {/* Central O body with loop */}
          <path
            d="M 188 84 C 168 84, 168 55, 188 55 C 208 55, 208 84, 188 84 Z"
            stroke="#8c5d2b"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Inside middle small loop representing the inner curl coordinate in the image */}
          <circle cx="188" cy="74" r="3.5" fill="#8c5d2b" />
          {/* Brown Umlaut dots on top of ö */}
          <circle cx="176" cy="40" r="5.5" fill="#8c5d2b" />
          <circle cx="200" cy="40" r="5.5" fill="#8c5d2b" />

          {/* n Curl */}
          <path
            d="M 224 82 C 224 70, 230 60, 238 65 C 248 71, 246 84, 250 92 C 254 100, 260 92, 262 82 C 265 72, 270 65, 275 70 C 280 75, 276 88, 272 95 C 268 102, 262 105, 255 98 C 248 91, 245 95, 242 98"
            stroke="#0ca367"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* n End swirl cap */}
          <circle cx="224" cy="84" r="3.5" fill="#0ca367" />
          <circle cx="276" cy="96" r="3.5" fill="#0ca367" />
        </g>

        {/* Playful chunky BLINK SALON text */}
        <text
          x="160"
          y="132"
          textAnchor="middle"
          fill="#dfc578"
          fontSize="25"
          fontWeight="900"
          fontFamily="system-ui, -apple-system, sans-serif"
          letterSpacing="0.12em"
        >
          BLINK SALON
        </text>
      </svg>
    </div>
  );
}
