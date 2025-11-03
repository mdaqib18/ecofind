import { db } from './firebaseConfig'
import { doc, getDoc, setDoc } from 'firebase/firestore'

const getDocData = async (ref) => {
  const snap = await getDoc(ref)
  return snap.exists() ? snap.data() : null
}

export const getCart = async (userId) => {
  const ref = doc(db, 'carts', userId)
  const data = await getDocData(ref)
  return data?.items || []
}

export const addToCart = async (userId, productId) => {
  const ref = doc(db, 'carts', userId)
  const items = await getCart(userId)
  if (!items.includes(productId)) items.push(productId)
  await setDoc(ref, { items })
  return items
}

export const removeFromCart = async (userId, productId) => {
  const ref = doc(db, 'carts', userId)
  const items = (await getCart(userId)).filter(id => id !== productId)
  await setDoc(ref, { items })
  return items
}
