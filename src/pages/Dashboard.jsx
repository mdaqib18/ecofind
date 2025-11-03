import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { db } from '../services/firebaseConfig.js'
import { doc, getDoc, setDoc } from 'firebase/firestore'

export default function Dashboard() {
  const { user } = useAuth()
  const [username, setUsername] = useState(user?.displayName || '')
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState(user?.email || '')

  useEffect(() => {
    (async () => {
      if (!user) return
      const snap = await getDoc(doc(db, 'users', user.uid))
      const data = snap.exists() ? snap.data() : {}
      setUsername(data.username || user.displayName || '')
      setEmail(data.email || user.email)
      setLoading(false)
    })()
  }, [user])

  const onSave = async (e) => {
    e.preventDefault()
    await setDoc(doc(db, 'users', user.uid), { username, email }, { merge: true })
    alert('Profile updated')
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className="max-w-xl mx-auto card p-6">
      <h2 className="text-xl font-semibold mb-4">User Dashboard</h2>
      <form onSubmit={onSave} className="space-y-3">
        <div>
          <label className="text-sm text-gray-600">Email</label>
          <input className="w-full border rounded-xl px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="text-sm text-gray-600">Username</label>
          <input className="w-full border rounded-xl px-3 py-2" value={username} onChange={e=>setUsername(e.target.value)} />
        </div>
        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  )
}
