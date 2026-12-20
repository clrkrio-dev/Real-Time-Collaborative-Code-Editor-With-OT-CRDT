import { tokenize } from '../../lib/highlight.js';
import './auth.css';

const LINES = [
  'export class SyncEngine {',
  '  apply(op: Op) {',
  '    const merged = this.doc.merge(op);',
  '    this.emit(\'change\', merged);',
  '    return merged.version;',
  '  }',
  '}',
];

const CURSORS = [
  { cls: 'a', name: 'Maya', color: '#A78BFA' },
  { cls: 'b', name: 'Leo', color: '#22D3EE' },
  { cls: 'c', name: 'Sofia', color: '#FBBF24' },
];

/** Decorative editor window with three animated collaborator cursors. */
export default function HeroPreview() {
  return (
    <div className="hero-window" aria-hidden="true">
      <div className="hero-window__bar">
        <span /><span /><span />
        <em>syncEngine.ts</em>
      </div>
      <div className="hero-window__code">
        {LINES.map((l, i) => (
          <div className="hero-line" key={i}>
            <span className="hero-line__n">{i + 1}</span>
            <span>
              {tokenize(l).map((t, j) => <span key={j} className={`tok tok--${t.type}`}>{t.text}</span>)}
            </span>
          </div>
        ))}
        {CURSORS.map((c) => (
          <span key={c.cls} className={`hero-cursor hero-cursor--${c.cls}`} style={{ '--c': c.color }}>
            <b>{c.name}</b>
          </span>
        ))}
      </div>
    </div>
  );
}
