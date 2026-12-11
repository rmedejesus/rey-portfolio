import { useEffect, useRef, useState } from 'react'

// Original pixel sprites: an alien and a game controller
const sprites = [
  ['00100100', '00011000', '00111100', '01011010', '11111111', '10111101', '10100101', '00100100'],
  ['01111110', '11111111', '10111101', '00011010', '10111101', '11111111', '11000011', '10000001'],
]

// function rider(g, x, y, lean) {
//   g.save(); g.translate(x, y); g.rotate(lean)
//   g.lineCap = g.lineJoin = 'round'
//   const line = (color, width, pts) => {
//     g.strokeStyle = color; g.lineWidth = width; g.beginPath()
//     pts.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.stroke()
//   }
//   line('#ff7438', 7, [[-34, 18], [-26, 22], [28, 22], [37, 17]]) // board
//   line('#eef4ff', 7, [[-16, 19], [-10, 4], [2, -4], [12, 6], [14, 19]]) // legs
//   line('#9fd8ff', 12, [[2, -6], [8, -24]]) // body
//   line('#9fd8ff', 5, [[-16, -16], [6, -20], [26, -26]]) // arms
//   g.fillStyle = '#eef4ff'; g.beginPath(); g.arc(11, -37, 8, 0, 7); g.fill()
//   g.restore()
// }

export default function Hobbies() {
  const canvas = useRef(), video = useRef(), time = useRef(0)
  const [hasVideo, setHasVideo] = useState(false)
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (!video.current) return
    if (playing) video.current.play().catch(() => {})
    else video.current.pause()
  }, [playing, hasVideo])

  useEffect(() => {
    const c = canvas.current, g = c.getContext('2d')
    let frame, last
    const draw = now => {
      if (playing && last) time.current += Math.min(now - last, 50) / 1000
      last = now
      const t = time.current, w = innerWidth, h = innerHeight
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h }
      g.clearRect(0, 0, w, h)
      for (let i = 0; i < 12; i++) {
        const size = 4 + (i % 3)
        const x = (i * .37 % 1) * w
        const y = h - ((t * (18 + i * 3) + i * 137) % (h + 80))
        g.fillStyle = i % 2 ? '#9fd8ff55' : '#ff743855'
        sprites[i % 2].forEach((row, r) =>
          [...row].forEach((on, k) => on === '1' && g.fillRect(x + k * size, y + r * size, size, size)))
      }
      // if (!hasVideo) {
      //   const slope = x => h * .62 + (x / w) * h * .28
      //   g.fillStyle = '#eef4ff14'
      //   g.beginPath(); g.moveTo(0, slope(0)); g.lineTo(w, slope(w)); g.lineTo(w, h); g.lineTo(0, h); g.fill()
      //   const x = ((t * 140 + w * .3) % (w + 200)) - 100
      //   const air = Math.max(0, Math.sin(t * 1.3) - .6) * 220
      //   const y = slope(x) - 22 - air
      //   g.fillStyle = '#eef4ff'
      //   if (!air) for (let i = 1; i < 14; i++) g.fillRect(x - 30 - i * 7, y + 18 - i * 2 - ((i * 13) % 11), 3, 3)
      //   rider(g, x, y, Math.atan2(h * .28, w) - air / 300)
      // }
      if (playing) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    const redraw = () => { if (!playing) frame = requestAnimationFrame(draw) }
    addEventListener('resize', redraw)
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', redraw) }
  }, [playing, hasVideo])

  return (
    <>
      <div className="backdrop" aria-hidden="true">
        <video ref={video} src="/snowboarding.mp4" muted loop playsInline preload="auto"
          className={hasVideo ? 'ready' : ''} onLoadedData={() => setHasVideo(true)} onError={() => setHasVideo(false)} />
        <canvas ref={canvas} />
      </div>
      <button className="motion" onClick={() => setPlaying(!playing)}>
        {playing ? 'Pause background' : 'Play background'}
      </button>
    </>
  )
}
