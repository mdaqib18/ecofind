import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, updateProfile } from 'firebase/auth'
import { auth, db } from '../services/firebaseConfig.js'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u)
      setLoading(false)
    })
    return () => unsub()
  }, [])

  const saveUsername = async (username) => {
    if (!auth.currentUser) return
    await updateProfile(auth.currentUser, { displayName: username })
    await setDoc(doc(db, 'users', auth.currentUser.uid), {
      email: auth.currentUser.email,
      username
    }, { merge: true })
  }

  const updateUserFields = async (fields) => {
    if (!auth.currentUser) return
    await updateDoc(doc(db, 'users', auth.currentUser.uid), fields)
  }

  const logout = async () => await auth.signOut()

  return (
    <AuthContext.Provider value={{ user, loading, logout, saveUsername, updateUserFields }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
