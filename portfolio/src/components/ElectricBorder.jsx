import './ElectricBorder.css'

export default function ElectricBorder({ children, className = '', color = '#7C3AED' }) {
  return <div className={`electric-border ${className}`} style={{ '--electric-color': color }}>
    {children}
  </div>
}
