import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { ShoppingCart, Plus, List, User } from 'lucide-react'

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-brand/10 text-brand flex items-center justify-center font-bold">E</div>
          <span className="text-xl font-semibold">EcoFinds</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/" className="hover:text-brand">Home</NavLink>
          {user && <NavLink to="/my-listings" className="hover:text-brand flex items-center gap-1"><List size={18}/> My Listings</NavLink>}
          {user && <NavLink to="/add-product" className="hover:text-brand flex items-center gap-1"><Plus size={18}/> Add</NavLink>}
          {user && <NavLink to="/cart" className="hover:text-brand flex items-center gap-1"><ShoppingCart size={18}/> Cart</NavLink>}
          {user && <NavLink to="/purchases" className="hover:text-brand">Purchases</NavLink>}
        </nav>

        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Link to="/login" className="btn">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign up</Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200">
                <User size={18} /> <span className="hidden sm:inline">{user.displayName || 'Profile'}</span>
              </Link>
              <button onClick={logout} className="btn">Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
