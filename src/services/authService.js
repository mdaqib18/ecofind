import { auth, db } from './firebaseConfig'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'

export const signup = async (email, password, username='') => {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  if (username) await updateProfile(cred.user, { displayName: username })
  await setDoc(doc(db, 'users', cred.user.uid), { email, username }, { merge: true })
  return cred.user
}

export const login = (email, password) => signInWithEmailAndPassword(auth, email, password)

export const logout = () => signOut(auth)
