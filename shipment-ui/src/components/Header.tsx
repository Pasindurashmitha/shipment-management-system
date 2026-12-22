
import { Link } from 'react-router-dom'

function Header() {
  return (
    <nav className="navbar navbar-dark bg-primary">
      <div className="container">
        <Link to="/" className="navbar-brand mb-0">
          Ceylon Swift Shipping | Shipment Management
        </Link>
      </div>
    </nav>
  )
}

export default Header
