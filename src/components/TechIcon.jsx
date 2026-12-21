import React from 'react';
import { Code2, Database, GitBranch, Terminal } from 'lucide-react';

/**
 * Clean, lightweight SVG brand & technology badges tuned for crisp contrast
 * on light backgrounds.
 */
export function TechIcon({ iconKey, size = 22 }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': 'true',
  };

  switch (iconKey) {
    case 'c':
      return (
        <svg {...commonProps}>
          <path
            d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
            fill="rgba(37, 99, 235, 0.14)"
            stroke="#2563eb"
            strokeWidth="1.6"
          />
          <path
            d="M15.2 9.4A4.2 4.2 0 1 0 15.2 14.6"
            stroke="#1d4ed8"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'java':
      return (
        <svg {...commonProps}>
          <path
            d="M7 15.5C7 17.4 9.2 19 12 19C14.8 19 17 17.4 17 15.5H7Z"
            fill="rgba(234, 88, 12, 0.16)"
            stroke="#ea580c"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M17 15.5H18.5A1.5 1.5 0 0 1 18.5 18.5H17"
            stroke="#ea580c"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M10 12C10 10.5 11.5 10 11.5 8.2M14 12C14 10.5 15.2 10 15.2 8.2"
            stroke="#0284c7"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M6 21H18" stroke="#ea580c" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'php':
      return (
        <svg {...commonProps}>
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="6.5"
            fill="rgba(79, 70, 229, 0.12)"
            stroke="#4f46e5"
            strokeWidth="1.6"
          />
          <text
            x="12"
            y="14.2"
            textAnchor="middle"
            fill="#4338ca"
            fontSize="7"
            fontWeight="700"
            fontFamily="monospace"
          >
            PHP
          </text>
        </svg>
      );

    case 'python':
      return (
        <svg {...commonProps}>
          <path
            d="M12 3C9.2 3 8.5 4.2 8.5 6.2V8.2H12.5V9H6.5C4.5 9 3.5 10.4 3.5 12.6C3.5 14.8 4.4 16 6.2 16H8V13.8C8 11.9 9.5 10.5 11.5 10.5H15C16.4 10.5 17.5 9.4 17.5 8V6.2C17.5 4.2 15.8 3 12 3Z"
            fill="rgba(2, 132, 199, 0.16)"
            stroke="#0284c7"
            strokeWidth="1.4"
          />
          <path
            d="M12 21C14.8 21 15.5 19.8 15.5 17.8V15.8H11.5V15H17.5C19.5 15 20.5 13.6 20.5 11.4C20.5 9.2 19.6 8 17.8 8H16V10.2C16 12.1 14.5 13.5 12.5 13.5H9C7.6 13.5 6.5 14.6 6.5 16V17.8C6.5 19.8 8.2 21 12 21Z"
            fill="rgba(217, 119, 6, 0.16)"
            stroke="#d97706"
            strokeWidth="1.4"
          />
          <circle cx="10" cy="5.7" r="0.9" fill="#0284c7" />
          <circle cx="14" cy="18.3" r="0.9" fill="#d97706" />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...commonProps}>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3.5"
            fill="rgba(234, 179, 8, 0.22)"
            stroke="#ca8a04"
            strokeWidth="1.6"
          />
          <text
            x="13.5"
            y="17"
            textAnchor="middle"
            fill="#a16207"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );

    case 'html':
      return (
        <svg {...commonProps}>
          <path
            d="M4 3L5.6 18.5L12 21L18.4 18.5L20 3H4Z"
            fill="rgba(234, 88, 12, 0.15)"
            stroke="#ea580c"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8H15.5L15.1 11.5H9.2L9.6 14.8L12 15.6L14.4 14.8L14.7 13"
            stroke="#c2410c"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'css':
      return (
        <svg {...commonProps}>
          <path
            d="M4 3L5.6 18.5L12 21L18.4 18.5L20 3H4Z"
            fill="rgba(2, 132, 199, 0.15)"
            stroke="#0284c7"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8H15.5L14.9 14.8L12 15.8L9.1 14.8L8.9 12.8"
            stroke="#0369a1"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'react':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="2.1" fill="#0284c7" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            stroke="#0284c7"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#0284c7"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#0284c7"
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'django':
      return (
        <svg {...commonProps}>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="4"
            fill="rgba(5, 150, 105, 0.14)"
            stroke="#059669"
            strokeWidth="1.6"
          />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#047857"
            fontSize="7.2"
            fontWeight="700"
            fontFamily="monospace"
          >
            Dj/Fl
          </text>
        </svg>
      );

    case 'mysql':
      return <Database size={size} color="#0284c7" aria-hidden="true" />;

    case 'sqlite':
      return (
        <svg {...commonProps}>
          <ellipse
            cx="12"
            cy="6.5"
            rx="7"
            ry="2.8"
            fill="rgba(2, 132, 199, 0.14)"
            stroke="#0284c7"
            strokeWidth="1.6"
          />
          <path
            d="M5 6.5V17.5C5 19.05 8.13 20.3 12 20.3C15.87 20.3 19 19.05 19 17.5V6.5"
            stroke="#0284c7"
            strokeWidth="1.6"
          />
          <path
            d="M5 12C5 13.55 8.13 14.8 12 14.8C15.87 14.8 19 13.55 19 12"
            stroke="#0284c7"
            strokeWidth="1.4"
            strokeDasharray="2 2"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg {...commonProps}>
          <path
            d="M17.5 3.5L21 5.2V18.8L17.5 20.5L9 13.5L5.2 16.5L3.5 15.5V8.5L5.2 7.5L9 10.5L17.5 3.5Z"
            fill="rgba(37, 99, 235, 0.15)"
            stroke="#2563eb"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'git':
      return <GitBranch size={size} color="#ea580c" aria-hidden="true" />;

    case 'github':
      return (
        <svg {...commonProps} style={{ color: 'var(--text-primary)' }}>
          <path
            d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 16.2 5.22 19.75 9 21C9.47 21.08 9.65 20.8 9.65 20.55V18.9C7 19.48 6.45 17.78 6.45 17.78C6.02 16.68 5.4 16.38 5.4 16.38C4.55 15.8 5.47 15.81 5.47 15.81C6.42 15.88 6.92 16.79 6.92 16.79C7.77 18.25 9.15 17.83 9.7 17.58C9.78 16.96 10.03 16.54 10.31 16.3C8.2 16.06 5.98 15.25 5.98 11.6C5.98 10.56 6.35 9.71 6.96 9.04C6.86 8.8 6.53 7.83 7.05 6.52C7.05 6.52 7.85 6.26 9.66 7.49C10.42 7.28 11.22 7.17 12.02 7.17C12.82 7.17 13.62 7.28 14.38 7.49C16.19 6.26 16.99 6.52 16.99 6.52C17.51 7.83 17.18 8.8 17.08 9.04C17.69 9.71 18.06 10.56 18.06 11.6C18.06 15.26 15.83 16.06 13.72 16.3C14.07 16.6 14.37 17.18 14.37 18.09V20.55C14.37 20.8 14.55 21.09 15.03 21C18.78 19.75 21.5 16.2 21.5 12C21.5 6.75 17.25 2.5 12 2.5Z"
            fill="rgba(99, 102, 241, 0.14)"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'xampp':
      return <Terminal size={size} color="#ea580c" aria-hidden="true" />;

    default:
      return <Code2 size={size} color="#0284c7" aria-hidden="true" />;
  }
}
