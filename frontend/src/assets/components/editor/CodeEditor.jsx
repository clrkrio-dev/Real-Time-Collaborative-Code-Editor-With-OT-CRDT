import { useEffect, useMemo, useRef, useState } from 'react';
import { tokenize } from '../../lib/highlight.js';
import useCursors from '../../hooks/useCursors.js';
import { useSettings } from '../../context/SettingsContext.jsx';
import { useWorkspace } from '../../context/workspaceContext.js';
import RemoteCursor from './RemoteCursor.jsx';
import Minimap from './Minimap.jsx';
import VersionBanner from './VersionBanner.jsx';
import { GUTTER, PAD } from './layout.js';
import './editor.css';

const mix = (color, pct) => `color-mix(in srgb, ${color} ${pct}%, transparent)`;

/**
 * Read-only code view with live collaborator cursors. Click a line to move your own caret.
 * Render with key={fileId} so your caret resets when the file changes.
 */
export default function CodeEditor({ fileId, version, onRestore, onBack, onCaret, children }) {
  const { settings } = useSettings();
  const { workspace } = useWorkspace();
  const { files, users } = workspace;
  const lines = useMemo(() => (files[fileId] || '').split('\n'), [fileId, files]);
  const rows = useMemo(() => lines.map(tokenize), [lines]);
  const remote = useCursors(fileId, settings.animations);

  const startLine = Math.min(19, lines.length - 1);
  const [me, setMe] = useState({ line: startLine, col: Math.min(32, lines[startLine].length) });
  const probe = useRef(null);

  useEffect(() => {
    onCaret?.({ line: me.line + 1, col: me.col + 1 });
  }, [me.line, me.col, onCaret]);

  const tint = {};
  remote.forEach((c) => { tint[c.line] = mix(c.user.color, 8); });
  tint[me.line] = 'rgba(255,255,255,.045)';

  const marks = version ? new Set(version.lines) : null;
  const vColor = version ? users[version.who]?.color : null;

  function place(i, e) {
    const charW = probe.current.getBoundingClientRect().width / 10;
    const rect = e.currentTarget.getBoundingClientRect();
    const col = Math.round((e.clientX - rect.left - GUTTER - PAD) / charW);
    setMe({ line: i, col: Math.max(0, Math.min(lines[i].length, col)) });
  }

  const markers = [...remote.map((c) => ({ line: c.line, color: c.user.color })), { line: me.line, color: users.you.color }];

  return (
    <div className="code">
      <div className="code__scroll" role="textbox" aria-readonly="true" aria-label={`Code editor: ${fileId}`} tabIndex={0}>
        <div className="code__body">
          {rows.map((toks, i) => {
            const marked = marks?.has(i);
            const style = { '--row': marked ? mix(vColor, 14) : tint[i] ?? 'transparent', '--mark': marked ? vColor : 'transparent' };
            return (
              <div key={i} className={`code__line ${me.line === i ? 'is-me' : ''}`} style={style} onClick={(e) => place(i, e)}>
                <span className="code__num">{i + 1}</span>
                <span className="code__text">
                  {toks.map((t, j) => <span key={j} className={`tok tok--${t.type}`}>{t.text}</span>)}
                </span>
              </div>
            );
          })}

          {remote.map((c) => (
            <RemoteCursor key={c.id} user={c.user} line={c.line} col={c.col} end={c.end} label={settings.cursorLabels} />
          ))}
          <RemoteCursor user={users.you} line={me.line} col={me.col} label={false} />
          <span ref={probe} className="code__probe" aria-hidden="true">0000000000</span>
        </div>
      </div>

      <Minimap lines={lines} markers={markers} />
      {version && <VersionBanner version={version} onRestore={onRestore} onBack={onBack} />}
      {children}
    </div>
  );
}
