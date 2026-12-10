import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Lorena — all files archived with love
      </p>
      <p className="footer-links">
        <a href="https://github.com/kcastiblancorojas" target="_blank" rel="noreferrer">GitHub</a>
        <span aria-hidden="true">·</span>
        <a href="mailto:kcastibl@my.centennialcollege.ca">Email</a>
        <span aria-hidden="true">·</span>
        <Link to="/contact">Send a letter</Link>
      </p>
    </footer>
  )
}
