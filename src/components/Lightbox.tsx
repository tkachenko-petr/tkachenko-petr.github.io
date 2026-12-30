import { useHydrated } from '../useHydrated'
import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { Project } from '../data/projects'
import './Lightbox.css'

type Shot = Project['screenshot']
type Gallery = { images: readonly Shot[]; index: number }
const Viewer = createContext<(gallery: Gallery) => void>(() => {})

export function ImagePreview({ images, index = 0, eager = false, reveal }: { images: readonly Shot[]; index?: number; eager?: boolean; reveal?: boolean }) {
  const enabled = useHydrated()
  const open = useContext(Viewer)
  const image = images[index]
  return (
    <figure className="project-preview" data-scroll-reveal={reveal}>
      <button disabled={!enabled} className="project-image" type="button" aria-label={`Увеличить: ${image.alt}`} aria-haspopup="dialog"
        onClick={event => {
          event.currentTarget.focus({ preventScroll: true })
          open({ images, index })
        }}>
        <img src={image.src} alt={image.alt} width={image.width} height={image.height}
          loading={eager ? 'eager' : 'lazy'} decoding={eager ? 'sync' : 'async'} />
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6M6 10h8m-4-4v8" />
        </svg>
      </button>
      <figcaption className="text-muted">{image.caption}</figcaption>
    </figure>
  )
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [gallery, setGallery] = useState<Gallery | null>(null)
  return (
    <Viewer.Provider value={setGallery}>
      {children}
      {gallery && <Lightbox {...gallery} onClose={() => setGallery(null)} />}
    </Viewer.Provider>
  )
}

function Lightbox({ images, index, onClose }: Gallery & { onClose: () => void }) {
  const modal = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(index)
  const [zoom, setZoom] = useState(1)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const gesture = useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const image = images[current]
  const multiple = images.length > 1
  const factor = Math.min(size.width / image.width, size.height / image.height) * zoom

  useLayoutEffect(() => {
    const dialog = modal.current!
    const area = stage.current!
    dialog.showModal()
    dialog.querySelector<HTMLButtonElement>('.viewer-close')?.focus()
    const observer = new ResizeObserver(([entry]) => setSize(entry.contentRect))
    observer.observe(area)
    return () => {
      observer.disconnect()
      dialog.close()
    }
  }, [])

  useLayoutEffect(() => {
    const area = stage.current!
    area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2
    area.scrollTop = (area.scrollHeight - area.clientHeight) / 2
  }, [zoom, current, size])

  function move(delta: number) {
    gesture.current = null
    setZoom(1)
    setCurrent(i => (i + delta + images.length) % images.length)
  }

  return (
    <dialog className="lightbox" ref={modal} aria-label="Просмотр изображений"
      onCancel={event => { event.preventDefault(); onClose() }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={event => {
        if (event.key === 'Tab') {
          const controls = event.currentTarget.querySelectorAll<HTMLElement>('button:enabled, [tabindex="0"]')
          const first = controls[0]
          const last = controls[controls.length - 1]
          if (event.target === (event.shiftKey ? first : last)) {
            event.preventDefault()
            const next = event.shiftKey ? last : first
            next.focus()
          }
        }
        // Leave arrow keys to the native scroll area, even at its edges.
        if (zoom > 1 && event.target === stage.current) return
        if (multiple && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}>
      <div className="viewer-panel">
        <div className="viewer-tools">
          <button aria-label="Уменьшить" disabled={zoom === 1} onClick={() => setZoom(zoom - 1)}>−</button>
          <button aria-label={`${zoom * 100}% — сбросить масштаб`} onClick={() => setZoom(1)}>{zoom * 100}%</button>
          <button aria-label="Увеличить" disabled={zoom === 6} onClick={() => setZoom(zoom + 1)}>+</button>
          <button className="viewer-close" aria-label="Закрыть" onClick={onClose}>×</button>
        </div>
        <div ref={stage} className="viewer-stage" data-zoomed={zoom > 1} tabIndex={0} role="group" aria-label="Область снимка"
          onPointerDown={e => {
            if (!e.isPrimary || e.button !== 0) { gesture.current = null; return }
            const el = e.currentTarget
            gesture.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop }
            el.setPointerCapture(e.pointerId)
          }}
          onPointerMove={e => {
            const start = gesture.current
            if (start && zoom > 1 && e.pointerType === 'mouse') {
              e.currentTarget.scrollTo(start.left + start.x - e.clientX, start.top + start.y - e.clientY)
            }
          }}
          onPointerCancel={() => { gesture.current = null }}
          onPointerUp={e => {
            const start = gesture.current
            gesture.current = null
            if (!start || zoom !== 1 || !multiple || e.pointerType !== 'touch') return
            const dx = e.clientX - start.x
            if (Math.abs(dx) > Math.max(50, Math.abs(e.clientY - start.y) * 2)) move(dx > 0 ? -1 : 1)
          }}>
          <img draggable={false} src={image.src} alt={image.alt} width={image.width} height={image.height}
            style={{ width: image.width * factor, height: image.height * factor }} />
        </div>
        <div className="viewer-caption">
          {multiple && <button aria-label="Предыдущий снимок" onClick={() => move(-1)}>←</button>}
          <p aria-live="polite" aria-atomic="true">
            {multiple && <strong>{current + 1} / {images.length}</strong>}
            {image.caption}
          </p>
          {multiple && <button aria-label="Следующий снимок" onClick={() => move(1)}>→</button>}
        </div>
      </div>
    </dialog>
  )
}
