import { Link } from 'react-router-dom'
import { useLocation } from 'react-router-dom'

// ... existing code ...

export default function SiteHeader() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  // ... existing code ...
}
