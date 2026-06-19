export default function SiteContainer({ children, className = '', ...props }) {
  return (
    <div className={`siteContainer${className ? ` ${className}` : ''}`} {...props}>
      {children}
    </div>
  )
}
