import monaco from './editorConfig.js'

const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js'

let pythonWorker = null
let pythonReady = false
let pythonBusy = false

// One persistent worker keeps the Python runtime loaded between runs
const getPythonWorker = () => {
  if (pythonWorker) return pythonWorker
  const source = `
    importScripts(${JSON.stringify(PYODIDE_URL)})
    let pyodide = null
    self.onmessage = async ({ data }) => {
      try {
        if (!pyodide) { pyodide = await loadPyodide(); self.postMessage({ ready: true }) }
        const lines = []
        const push = (text) => { if (lines.length < 200) lines.push(text) }
        pyodide.setStdout({ batched: push })
        pyodide.setStderr({ batched: push })
        try { await pyodide.runPythonAsync(data) } catch (err) { push(String(err.message ?? err)) }
        self.postMessage({ lines })
      } catch (err) {
        self.postMessage({ lines: [String(err.message ?? err)] })
      }
    }`
  pythonWorker = new Worker(URL.createObjectURL(new Blob([source], { type: 'text/javascript' })))
  return pythonWorker
}

const runPython = (code) => new Promise((resolve) => {
  if (pythonBusy) return resolve(['Python is already running.'])
  const worker = getPythonWorker()
  pythonBusy = true
  let done = false
  let timer
  const arm = (ms) => { clearTimeout(timer); timer = setTimeout(stop, ms) }
  const finish = (lines) => {
    if (done) return
    done = true
    clearTimeout(timer)
    worker.onmessage = null
    worker.onerror = null
    pythonBusy = false
    resolve(lines)
  }
  const stop = () => {
    worker.terminate()
    pythonWorker = null
    pythonReady = false
    finish(['Stopped after 8 seconds.'])
  }
  arm(pythonReady ? 8000 : 60000)
  worker.onmessage = ({ data }) => {
    if (data.ready) { pythonReady = true; arm(8000); return }
    finish(data.lines?.length ? data.lines : ['(no output)'])
  }
  worker.onerror = (event) => {
    event.preventDefault?.()
    worker.terminate()
    pythonWorker = null
    pythonReady = false
    finish([event.message || 'Could not load the Python runtime. Check your connection.'])
  }
  worker.postMessage(code)
})

/** Runs JS, TS or Python in the browser and returns the console lines. */
export async function runCode(model, onStatus = () => {}) {
  const language = model.getLanguageId()
  if (language === 'python') {
    if (!pythonReady) onStatus('Loading the Python runtime (first run only)…')
    return runPython(model.getValue())
  }
  if (language !== 'javascript' && language !== 'typescript') return ['Only JavaScript, TypeScript and Python files can run.']

  let code = model.getValue()
  if (language === 'typescript') {
    const getWorker = await monaco.languages.typescript.getTypeScriptWorker()
    const client = await getWorker(model.uri)
    const out = await client.getEmitOutput(model.uri.toString())
    code = out.outputFiles[0]?.text ?? ''
  }

  const source = `
    const show = (v) => typeof v === 'string' ? v : JSON.stringify(v)
    console.log = console.info = console.warn = console.error = (...a) => postMessage({ line: a.map(show).join(' ') })
    onmessage = (e) => {
      try { new Function('exports', e.data)({}) } catch (err) { postMessage({ line: String(err) }) }
      setTimeout(() => postMessage({ done: true }), 50)
    }`
  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }))

  return new Promise((resolve) => {
    const lines = []
    let worker
    const finish = () => { clearTimeout(timer); worker?.terminate(); URL.revokeObjectURL(url); resolve(lines.length ? lines : ['(no output)']) }
    const timer = setTimeout(() => { lines.push('Stopped after 3 seconds.'); finish() }, 3000)
    try {
      worker = new Worker(url)
      worker.onmessage = ({ data }) => (data.done ? finish() : lines.length < 200 && lines.push(data.line))
      worker.onerror = (e) => { lines.push(e.message || 'Could not run code here.'); finish() }
      worker.postMessage(code)
    } catch (err) { lines.push(String(err)); finish() }
  })
}
