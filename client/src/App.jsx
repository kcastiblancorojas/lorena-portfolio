import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import AdminRoute from './auth/AdminRoute.jsx'
import Home from './pages/Home.jsx'

// Performance: every page except Home is loaded only when the visitor opens it
// (code splitting), so the first page of the site downloads less JavaScript.
const About = lazy(() => import('./pages/About.jsx'))
const Projects = lazy(() => import('./pages/Projects.jsx'))
const Education = lazy(() => import('./pages/Education.jsx'))
const Services = lazy(() => import('./pages/Services.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const Signin = lazy(() => import('./pages/Signin.jsx'))
const Signup = lazy(() => import('./pages/Signup.jsx'))
const Messages = lazy(() => import('./pages/Messages.jsx'))

// Go back to the top of the page whenever the route changes
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="site-main">
        <Suspense fallback={<p className="loading">Opening the file…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/education" element={<Education />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/messages"
              element={
                <AdminRoute>
                  <Messages />
                </AdminRoute>
              }
            />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
