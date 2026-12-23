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
  swap: 'M7 7h13M17 4l3 3-3 3M17 17H4M7 14l-3 3 3 3',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M5 12l4 4L19 6',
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

const FILE_TYPES = {
  '.env': ['ENV', '#d6a64f'],
  '.gitignore': ['GIT', '#f05a3f'],
  '.editorconfig': ['CFG', '#6b9fe8'],
  dockerfile: ['DOC', '#2496ed'],
  makefile: ['MK', '#6a994e'],
  readme: ['MD', '#7eaeff'],
  license: ['LIC', '#93a2b3'],
  js: ['JS', '#f0d54a'],
  jsx: ['JS', '#f0d54a'],
  mjs: ['JS', '#f0d54a'],
  cjs: ['JS', '#f0d54a'],
  ts: ['TS', '#4b8ed8'],
  tsx: ['TS', '#4b8ed8'],
  mts: ['TS', '#4b8ed8'],
  cts: ['TS', '#4b8ed8'],
  py: ['PY', '#4b8ed8'],
  css: ['CSS', '#4b8ed8'],
  scss: ['SC', '#cf76a6'],
  sass: ['SA', '#cf76a6'],
  less: ['LS', '#4b8ed8'],
  html: ['<>', '#e87945'],
  htm: ['<>', '#e87945'],
  json: ['{}', '#d6a64f'],
  jsonc: ['{}', '#d6a64f'],
  md: ['MD', '#7eaeff'],
  markdown: ['MD', '#7eaeff'],
  mdx: ['MD', '#7eaeff'],
  yaml: ['YML', '#c87878'],
  yml: ['YML', '#c87878'],
  toml: ['TOM', '#a78bca'],
  xml: ['XML', '#e87945'],
  svg: ['SVG', '#e8a43c'],
  sql: ['SQL', '#d6a64f'],
  sh: ['SH', '#8bab67'],
  bash: ['SH', '#8bab67'],
  zsh: ['SH', '#8bab67'],
  ps1: ['PS', '#4b8ed8'],
  bat: ['BAT', '#8bab67'],
  cmd: ['CMD', '#8bab67'],
  go: ['GO', '#56b6c2'],
  rs: ['RS', '#d98255'],
  java: ['JV', '#e87945'],
  kt: ['KT', '#a78bca'],
  kts: ['KT', '#a78bca'],
  c: ['C', '#7eaeff'],
  h: ['H', '#7eaeff'],
  cc: ['C++', '#7eaeff'],
  cpp: ['C++', '#7eaeff'],
  cxx: ['C++', '#7eaeff'],
  hpp: ['C++', '#7eaeff'],
  cs: ['C#', '#a78bca'],
  php: ['PHP', '#a78bca'],
  rb: ['RB', '#cf6868'],
  swift: ['SW', '#e87945'],
  dart: ['DT', '#56b6c2'],
  lua: ['LU', '#4b8ed8'],
  r: ['R', '#4b8ed8'],
  ex: ['EX', '#a78bca'],
  exs: ['EX', '#a78bca'],
  vue: ['VUE', '#55a98b'],
  svelte: ['SV', '#e87945'],
  astro: ['AST', '#e87945'],
  txt: ['TXT', '#93a2b3'],
  csv: ['CSV', '#55a98b'],
  tsv: ['TSV', '#55a98b'],
  png: ['IMG', '#a78bca'],
  jpg: ['IMG', '#a78bca'],
  jpeg: ['IMG', '#a78bca'],
  gif: ['IMG', '#a78bca'],
  webp: ['IMG', '#a78bca'],
  ico: ['IMG', '#a78bca'],
  pdf: ['PDF', '#cf6868'],
  zip: ['ZIP', '#d6a64f'],
  gz: ['ZIP', '#d6a64f'],
  tar: ['ZIP', '#d6a64f'],
}

export default function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}

export function FileIcon({ name, size = 14 }) {
  const basename = String(name).split(/[\\/]/).pop()?.toLowerCase() ?? ''
  const extension = basename.startsWith('.') ? basename : basename.split('.').pop()
  const [label, color] = FILE_TYPES[basename] ?? FILE_TYPES[extension] ?? [extension.slice(0, 3).toUpperCase() || 'FILE', '#93a2b3']
  const fontSize = label.length > 2 ? 5.5 : 7

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 2.5h9.5L19 7v14.5H5z" fill={`${color}20`} stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M14.5 2.5V7H19" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <text x="12" y="16.5" fill={color} fontFamily="system-ui, sans-serif" fontSize={fontSize} fontWeight="700" textAnchor="middle">{label}</text>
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
