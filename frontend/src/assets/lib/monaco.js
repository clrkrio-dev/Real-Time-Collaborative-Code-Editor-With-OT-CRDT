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
    },
  })

define('tandem-dark', 'vs-dark', {
  bg: '#10151b', line: '#19212a', num: '#5d6b7a', accent: '#5eead4',
  comment: '8593a5', keyword: 'c4a7ff', string: 'f6c177', number: 'ff9b85', type: '7cc4ff',
})
define('tandem-light', 'vs', {
  bg: '#ffffff', line: '#f0f4f7', num: '#8794a3', accent: '#0f766e',
  comment: '5d6977', keyword: '6d28d9', string: '9a4d00', number: 'b4232f', type: '075da8',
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
