import './LogoLoop.css'
import { useRef } from 'react'

/** A seamless, CSS-only logo marquee based on React Bits' LogoLoop. */
export default function LogoLoop({ items, speed = 38, direction = 'left', className = '' }) {
  const trackRef = useRef(null)

  const setPlaybackRate = (rate) => {
    trackRef.current?.getAnimations().forEach((animation) => {
      animation.playbackRate = rate
    })
  }

  const content = items.map((item) => {
    const Icon = item.icon
    return <div className="logo-loop__item" key={item.name} title={item.name}>
      <span className="logo-loop__mark" style={{ '--logo-color': item.color }}>
        {Icon ? <Icon aria-hidden="true" /> : item.mark}
      </span>
      <span>{item.name}</span>
    </div>
  })

  return (
    <div className={`logo-loop ${className}`} onPointerEnter={() => setPlaybackRate(.35)} onPointerLeave={() => setPlaybackRate(1)} style={{ '--loop-duration': `${speed}s`, '--loop-direction': direction === 'right' ? 'reverse' : 'normal' }}>
      <div className="logo-loop__track" ref={trackRef}>
        <div className="logo-loop__group">{content}</div>
        <div className="logo-loop__group" aria-hidden="true">{content}</div>
      </div>
    </div>
  )
}
