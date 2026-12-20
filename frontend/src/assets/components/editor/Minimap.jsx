import './editor.css';

export default function Minimap({ lines, markers }) {
  return (
    <div className="minimap" aria-hidden="true">
      {lines.map((l, i) => {
        const t = l.trimStart();
        return <i key={i} style={{ width: Math.min(66, t.length * 1.5), marginLeft: 8 + (l.length - t.length) * 1.5 }} />;
      })}
      {markers.map((m, i) => <b key={i} style={{ top: 8 + m.line * 5, background: m.color }} />)}
    </div>
  );
}
