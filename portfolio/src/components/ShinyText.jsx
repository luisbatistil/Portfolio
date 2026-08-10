import './ShinyText.css'

/** A local copy of the React Bits ShinyText pattern. */
export default function ShinyText({ as: Tag = 'span', children, className = '', disabled = false, speed = 4 }) {
  return (
    <Tag
      className={`shiny-text${disabled ? ' shiny-text--disabled' : ''} ${className}`}
      style={{ '--shine-speed': `${speed}s` }}
    >
      {children}
    </Tag>
  )
}
