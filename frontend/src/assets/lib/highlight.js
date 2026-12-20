// Tiny TypeScript-ish tokenizer. Group index in the regex maps to TYPES.
const RE =
  /(\/\/.*$)|('(?:[^'\\]|\\.)*')|(?<!\.)\b(import|from|export|interface|class|private|constructor|const|return|new|type|function|if|get)\b(?!\s*:)|\b(this)\b|\b(\d+)\b|\b([A-Za-z_$][\w$]*)(?=\()|\b([A-Z][\w$]*)\b|(?<=\.)([A-Za-z_$][\w$]*)|([A-Za-z_$][\w$]*)/g;

const TYPES = [null, 'comment', 'string', 'keyword', 'this', 'number', 'fn', 'type', 'prop', 'ident'];

export function tokenize(line) {
  const out = [];
  let last = 0;
  let m;
  RE.lastIndex = 0;
  while ((m = RE.exec(line)) !== null) {
    if (m.index > last) out.push({ text: line.slice(last, m.index), type: 'plain' });
    let g = 1;
    while (g < 10 && m[g] === undefined) g++;
    out.push({ text: m[0], type: TYPES[g] || 'ident' });
    last = m.index + m[0].length;
    if (m[0].length === 0) RE.lastIndex++;
  }
  if (last < line.length) out.push({ text: line.slice(last), type: 'plain' });
  return out;
}
