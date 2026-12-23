import * as monaco from 'monaco-editor/esm/vs/editor/editor.api'
import 'monaco-editor/esm/vs/editor/editor.all'
import 'monaco-editor/esm/vs/editor/standalone/browser/quickAccess/standaloneGotoLineQuickAccess'
import 'monaco-editor/esm/vs/language/typescript/monaco.contribution'
import 'monaco-editor/esm/vs/language/css/monaco.contribution'
import 'monaco-editor/esm/vs/language/html/monaco.contribution'
import 'monaco-editor/esm/vs/language/json/monaco.contribution'
import 'monaco-editor/esm/vs/basic-languages/javascript/javascript.contribution'
import 'monaco-editor/esm/vs/basic-languages/typescript/typescript.contribution'
import 'monaco-editor/esm/vs/basic-languages/css/css.contribution'
import 'monaco-editor/esm/vs/basic-languages/html/html.contribution'
import 'monaco-editor/esm/vs/basic-languages/markdown/markdown.contribution'
import 'monaco-editor/esm/vs/basic-languages/python/python.contribution'
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker&inline'
import TsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker&inline'

self.MonacoEnvironment = {
  getWorker: (_, label) =>
    label === 'typescript' || label === 'javascript' ? new TsWorker() : new EditorWorker(),
}

/* ---- Customise the editor colours here ---- */
const define = (name, base, c) =>
  monaco.editor.defineTheme(name, {
    base,
    inherit: true,
    rules: [
      { token: 'comment', foreground: c.comment, fontStyle: 'italic' },
      { token: 'keyword', foreground: c.keyword },
      { token: 'string', foreground: c.string },
      { token: 'number', foreground: c.number },
      { token: 'type', foreground: c.type },
    ],
    colors: {
      'editor.background': c.bg,
      'editor.lineHighlightBackground': c.line,
      'editorLineNumber.foreground': c.num,
      'editorLineNumber.activeForeground': c.accent,
      'editorCursor.foreground': c.accent,
      'editor.selectionBackground': c.selection,
      'editor.inactiveSelectionBackground': c.selectionSoft,
      'editor.selectionHighlightBackground': c.selectionSoft,
      'editor.wordHighlightBackground': c.selectionSoft,
      'editor.wordHighlightStrongBackground': c.selectionSoft,
      'editor.findMatchBackground': c.find,
      'editor.findMatchHighlightBackground': c.selectionSoft,
      'editorBracketMatch.border': c.accent,
      'editorIndentGuide.background1': c.indent,
      'editorIndentGuide.activeBackground1': c.indentActive,
      'editorWidget.background': c.widget,
      'editorWidget.border': c.border,
      'editorSuggestWidget.background': c.widget,
      'editorSuggestWidget.border': c.border,
      'editorSuggestWidget.selectedBackground': c.selection,
      'editorHoverWidget.background': c.widget,
      'editorHoverWidget.border': c.border,
      'minimap.background': c.bg,
      'scrollbarSlider.background': c.scroll,
      'scrollbarSlider.hoverBackground': c.scrollHover,
      'scrollbarSlider.activeBackground': c.scrollHover,
    },
  })

define('tandem-dark', 'vs-dark', {
  bg: '#0d1117', line: '#161b22', num: '#8b949e', accent: '#3fb950',
  comment: '8b949e', keyword: 'bc8cff', string: '56d364', number: 'd29922', type: '58a6ff',
  selection: '#3fb95033', selectionSoft: '#3fb9501a', find: '#d2992255',
  indent: '#21262d', indentActive: '#30363d', widget: '#161b22', border: '#30363d',
  scroll: '#484f5866', scrollHover: '#484f5899',
})
define('tandem-light', 'vs', {
  bg: '#ffffff', line: '#f6f8fa', num: '#59636e', accent: '#1a7f37',
  comment: '59636e', keyword: '8250df', string: '1a7f37', number: '9a6700', type: '0969da',
  selection: '#1a7f3726', selectionSoft: '#1a7f3714', find: '#9a670033',
  indent: '#e6eaef', indentActive: '#d0d7de', widget: '#ffffff', border: '#d0d7de',
  scroll: '#8c959f55', scrollHover: '#8c959f88',
})

// CommonJS output lets the Run button execute files that use `export`
monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
  target: monaco.languages.typescript.ScriptTarget.ES2020,
  module: monaco.languages.typescript.ModuleKind.CommonJS,
  allowNonTsExtensions: true,
})

const languages = { js: 'javascript', jsx: 'javascript', ts: 'typescript', tsx: 'typescript', css: 'css', html: 'html', json: 'json', md: 'markdown', py: 'python' }
export const languageOf = (name) => languages[name.split('.').pop()] || 'plaintext'

export default monaco
