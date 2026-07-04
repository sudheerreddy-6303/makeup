import useReveal from '../useReveal'

// Wraps any block of markup so it slides/fades into place the first
// time it enters the viewport. Keeps motion consistent and centralized
// instead of scattering IntersectionObserver logic around each section.
// direction: "up" (default fade+rise), "left" (slides in from the left,
// moving left-to-right), or "right" (slides in from the right).
export default function Reveal({ as: Tag = 'div', className = '', direction = 'up', children, ...rest }) {
  const [ref, inView] = useReveal()
  return (
    <Tag ref={ref} className={`reveal reveal-${direction} ${inView ? 'in-view' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
