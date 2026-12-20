import { GUTTER, PAD, LINE_H, TOP } from './layout.js';
import './editor.css';

/** A colored caret (and optional selection + name flag) placed by line and column. */
export default function RemoteCursor({ user, line, col, end, label = true }) {
  const span = (end ?? col) - col;
  return (
    <div
      className="rc"
      style={{ '--c': user.color, left: `calc(${GUTTER + PAD}px + ${col}ch)`, top: TOP + line * LINE_H }}
    >
      {end != null && <span className="rc__sel" style={{ width: `${span}ch` }} />}
      <span className="rc__caret" style={{ left: `${span}ch` }} />
      {label && <span className="rc__flag" style={{ left: `${span}ch` }}>{user.name}</span>}
    </div>
  );
}
