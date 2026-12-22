import monaco from './editorConfig.js'

/** Runs JS or TS inside a throwaway Web Worker and returns the console lines. */
export async function runCode(model) {
  const language = model.getLanguageId()
  if (language !== 'javascript' && language !== 'typescript') return ['Only JavaScript and TypeScript files can run.']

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
