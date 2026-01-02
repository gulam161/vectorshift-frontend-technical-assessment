import React from 'react';

const ICON_SIZE = 24;
const ICON_PROPS = {
  width: ICON_SIZE,
  height: ICON_SIZE,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: '#000000',
  strokeWidth: '2',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export const nodeIcons = {
  customInput: (
    <svg {...ICON_PROPS}>
      <rect x="3" y="8" width="14" height="10" rx="2" />
      <path d="M7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
      <path d="M12 12v4" />
      <path d="M10 14h4" />
    </svg>
  ),
  customOutput: (
    <svg {...ICON_PROPS}>
      <rect x="7" y="8" width="14" height="10" rx="2" />
      <path d="M17 8V6a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v2" />
      <path d="M12 12v4" />
      <path d="M10 14h4" />
    </svg>
  ),
  text: (
    <svg {...ICON_PROPS}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <line x1="7" y1="8" x2="17" y2="8" />
      <line x1="7" y1="12" x2="17" y2="12" />
      <line x1="7" y1="16" x2="13" y2="16" />
    </svg>
  ),
  llm: (
    <svg {...ICON_PROPS}>
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" />
    </svg>
  ),
  condition: (
    <svg {...ICON_PROPS}>
      <path d="M9 18l6-6-6-6" />
    </svg>
  ),
  math: (
    <svg {...ICON_PROPS}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <line x1="12" y1="5" x2="12" y2="19" />
    </svg>
  ),
  transform: (
    <svg {...ICON_PROPS}>
      <path d="M8 3L4 7l4 4" />
      <path d="M4 7h16" />
      <path d="M16 21l4-4-4-4" />
      <path d="M20 17H4" />
      <line x1="12" y1="3" x2="12" y2="21" />
    </svg>
  ),
  filter: (
    <svg {...ICON_PROPS}>
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  ),
  merge: (
    <svg {...ICON_PROPS}>
      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
    </svg>
  ),
};

export const getNodeIcon = (type) => {
  return nodeIcons[type] || (
    <svg {...ICON_PROPS}>
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    </svg>
  );
};

