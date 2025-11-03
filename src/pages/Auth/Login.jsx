import { useState } from 'react'
import { login } from '../../services/authService'
import { useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      await login(email, password)
      nav('/')
    } catch (e) {
      setErr(e.message)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 card p-6">
      <h1 className="text-2xl font-semibold">Welcome back</h1>
      <p className="text-gray-500 mb-4">Login to EcoFinds</p>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full border rounded-xl px-3 py-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full border rounded-xl px-3 py-2" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        {err && <div className="text-red-600 text-sm">{err}</div>}
        <button className="btn btn-primary w-full">Login</button>
      </form>
      <div className="text-sm mt-4 text-center">
        Don't have an account? <Link to="/signup" className="text-brand">Sign up</Link>
      </div>
    </div>
  )
}
