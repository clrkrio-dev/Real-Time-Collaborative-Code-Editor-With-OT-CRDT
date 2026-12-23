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
  account: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c.8-4 3.5-6 8-6s7.2 2 8 6',
  chevronDown: 'm6 9 6 6 6-6',
  chevronRight: 'm9 6 6 6-6 6',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  collapseAll: 'M4 4h16v16H4zM4 9h16M8 6.5h.01M11 6.5h.01',
  folderPlus: 'M3 6h6l2 3h10v11H3zM16 12v5M13.5 14.5h5',
}

export default function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}

export const Logo = ({ size = 18 }) => (
  <svg className="codeduo-icon" width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
    <path d="m10 7-6 7 6 7" fill="none" stroke="#5eead4" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m18 7 6 7-6 7" fill="none" stroke="#ff8a70" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m16 9-4 10" fill="none" stroke="#7cc4ff" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
)
