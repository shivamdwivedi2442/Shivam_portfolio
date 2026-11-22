import useInView from '../../hooks/useInView'

/** Scroll-reveal wrapper: fades + lifts its children into view. */
export default function Reveal({ as: Tag = 'div', delay = 0, y = 28, className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ '--d': `${delay}ms`, '--y': `${y}px` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
