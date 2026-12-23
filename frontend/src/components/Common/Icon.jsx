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
  '.env': ['ENV', '#d29922'],
  '.gitignore': ['GIT', '#f85149'],
  '.editorconfig': ['CFG', '#58a6ff'],
  dockerfile: ['DOC', '#58a6ff'],
  makefile: ['MK', '#d29922'],
  readme: ['MD', '#58a6ff'],
  license: ['LIC', '#8b949e'],
  js: ['JS', '#d29922'],
  jsx: ['JS', '#d29922'],
  mjs: ['JS', '#d29922'],
  cjs: ['JS', '#d29922'],
  ts: ['TS', '#58a6ff'],
  tsx: ['TS', '#58a6ff'],
  mts: ['TS', '#58a6ff'],
  cts: ['TS', '#58a6ff'],
  py: ['PY', '#58a6ff'],
  css: ['CSS', '#58a6ff'],
  scss: ['SC', '#bc8cff'],
  sass: ['SA', '#bc8cff'],
  less: ['LS', '#58a6ff'],
  html: ['<>', '#f85149'],
  htm: ['<>', '#f85149'],
  json: ['{}', '#d29922'],
  jsonc: ['{}', '#d29922'],
  md: ['MD', '#58a6ff'],
  markdown: ['MD', '#58a6ff'],
  mdx: ['MD', '#58a6ff'],
  yaml: ['YML', '#bc8cff'],
  yml: ['YML', '#bc8cff'],
  toml: ['TOM', '#bc8cff'],
  xml: ['XML', '#f85149'],
  svg: ['SVG', '#3fb950'],
  sql: ['SQL', '#d29922'],
  sh: ['SH', '#56d364'],
  bash: ['SH', '#56d364'],
  zsh: ['SH', '#56d364'],
  ps1: ['PS', '#58a6ff'],
  bat: ['BAT', '#56d364'],
  cmd: ['CMD', '#56d364'],
  go: ['GO', '#58a6ff'],
  rs: ['RS', '#f85149'],
  java: ['JV', '#f85149'],
  kt: ['KT', '#bc8cff'],
  kts: ['KT', '#bc8cff'],
  c: ['C', '#58a6ff'],
  h: ['H', '#58a6ff'],
  cc: ['C++', '#58a6ff'],
  cpp: ['C++', '#58a6ff'],
  cxx: ['C++', '#58a6ff'],
  hpp: ['C++', '#58a6ff'],
  cs: ['C#', '#bc8cff'],
  php: ['PHP', '#bc8cff'],
  rb: ['RB', '#f85149'],
  swift: ['SW', '#f85149'],
  dart: ['DT', '#58a6ff'],
  lua: ['LU', '#58a6ff'],
  r: ['R', '#58a6ff'],
  ex: ['EX', '#bc8cff'],
  exs: ['EX', '#bc8cff'],
  vue: ['VUE', '#3fb950'],
  svelte: ['SV', '#f85149'],
  astro: ['AST', '#f85149'],
  txt: ['TXT', '#8b949e'],
  csv: ['CSV', '#3fb950'],
  tsv: ['TSV', '#3fb950'],
  png: ['IMG', '#bc8cff'],
  jpg: ['IMG', '#bc8cff'],
  jpeg: ['IMG', '#bc8cff'],
  gif: ['IMG', '#bc8cff'],
  webp: ['IMG', '#bc8cff'],
  ico: ['IMG', '#bc8cff'],
  pdf: ['PDF', '#f85149'],
  zip: ['ZIP', '#d29922'],
  gz: ['ZIP', '#d29922'],
  tar: ['ZIP', '#d29922'],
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
  const [label, color] = FILE_TYPES[basename] ?? FILE_TYPES[extension] ?? [extension.slice(0, 3).toUpperCase() || 'FILE', '#8b949e']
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
    <path d="m10 7-6 7 6 7" fill="none" stroke="#3fb950" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m18 7 6 7-6 7" fill="none" stroke="#3fb950" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m16 9-4 10" fill="none" stroke="#56d364" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
)
