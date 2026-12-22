const PATHS = {
  files: 'M8 3h8l4 4v10H8zM16 3v4h4M8 7H4v14h12v-4',
  search: 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15 15l5 5',
  branch: 'M6 4v16M6 14c8 0 12-2 12-6M6 4h.01M6 20h.01M18 6h.01',
  run: 'M7 4l13 8-13 8z',
  people: 'M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 21c1-7 13-7 14 0M17 5a3 3 0 0 1 0 6M19 15c2 1 3 3 3 5',
  chat: 'M4 5h16v11H9l-5 4z',
  gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3',
  left: 'M3 4h18v16H3zM9 4v16',
  bottom: 'M3 4h18v16H3zM3 14h18',
  right: 'M3 4h18v16H3zM15 4v16',
  split: 'M3 4h18v16H3zM12 4v16',
  close: 'M6 6l12 12M18 6L6 18',
  min: 'M5 12h14',
  max: 'M5 5h14v14H5z',
  file: 'M6 3h8l4 4v14H6zM14 3v4h4',
  folder: 'M3 6h6l2 3h10v11H3z',
  plus: 'M12 5v14M5 12h14',
  logout: 'M10 5H5v14h5M14 8l4 4-4 4M18 12H9',
}

export default function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}

export const Logo = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
    <rect x="2" y="5" width="16" height="16" rx="5" fill="#5eead4" />
    <rect x="10" y="9" width="16" height="16" rx="5" fill="#ff8a70" opacity=".9" />
  </svg>
)
