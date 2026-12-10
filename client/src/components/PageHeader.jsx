// Title block used on every page: a typewriter "FILE 0X /" label over a script heading.
// `light` switches the text to cream for pages that sit on the olive desk background.
export default function PageHeader({ file, title, light = false, children }) {
  return (
    <div className={`page-header ${light ? 'on-desk' : ''}`}>
      <div>
        <p className="file-label">FILE {file} /</p>
        <h1 className="script-title">{title}</h1>
      </div>
      {/* optional actions on the right, e.g. the admin "+ Add" button */}
      {children}
    </div>
  )
}
