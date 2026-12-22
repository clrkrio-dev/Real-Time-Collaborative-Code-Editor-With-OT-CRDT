import { useRef } from 'react'

export default function ResizeHandle({ label, axis, value, min, max, onResize, reverse = false, percentage = false, className = '' }) {
  const dragOrigin = useRef(null)
  const step = percentage ? 2 : 10

  const resizeFromPointer = (event) => {
    if (!dragOrigin.current) return
    const position = axis === 'x' ? event.clientX : event.clientY
    const origin = dragOrigin.current
    const next = percentage
      ? ((position - origin.trackStart) / origin.trackSize) * 100
      : origin.value + (position - origin.position) * (reverse ? -1 : 1)
    onResize(Math.round(Math.min(max, Math.max(min, next))))
  }

  const onPointerDown = (event) => {
    event.preventDefault()
    const track = event.currentTarget.parentElement.getBoundingClientRect()
    dragOrigin.current = {
      position: axis === 'x' ? event.clientX : event.clientY,
      value,
      trackStart: axis === 'x' ? track.left : track.top,
      trackSize: axis === 'x' ? track.width : track.height,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerUp = (event) => {
    dragOrigin.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const onKeyDown = (event) => {
    const decrement = axis === 'x' ? event.key === 'ArrowLeft' : event.key === 'ArrowUp'
    const increment = axis === 'x' ? event.key === 'ArrowRight' : event.key === 'ArrowDown'
    if (!decrement && !increment) return
    event.preventDefault()
    const direction = (decrement ? -1 : 1) * (reverse ? -1 : 1)
    onResize(Math.min(max, Math.max(min, value + direction * step)))
  }

  return (
    <div
      className={`resize-handle ${axis === 'x' ? 'resize-vertical' : 'resize-horizontal'} ${className}`}
      role="separator"
      aria-label={label}
      aria-orientation={axis === 'x' ? 'vertical' : 'horizontal'}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={percentage ? `${value}%` : `${value} pixels`}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={resizeFromPointer}
      onPointerUp={onPointerUp}
      onLostPointerCapture={() => { dragOrigin.current = null }}
      onKeyDown={onKeyDown}
    />
  )
}
