import { db, storage } from './firebaseConfig'
import { collection, addDoc, getDocs, getDoc, doc, updateDoc, deleteDoc, query, where, orderBy } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'

const productsRef = collection(db, 'products')

export const addProduct = async (data, imageFile) => {
  let imageUrl = ''
  if (imageFile) {
    const storageRef = ref(storage, `products/${Date.now()}-${imageFile.name}`)
    await uploadBytes(storageRef, imageFile)
    imageUrl = await getDownloadURL(storageRef)
  }
  const docRef = await addDoc(productsRef, { ...data, imageUrl, createdAt: Date.now() })
  return docRef.id
}

export const getProducts = async (category='All', keyword='') => {
  const snapshot = await getDocs(productsRef)
  let list = snapshot.docs.map(d => ({ id: d.id, ...d.data() }))
  if (category && category !== 'All') list = list.filter(p => p.category === category)
  if (keyword) list = list.filter(p => p.title.toLowerCase().includes(keyword.toLowerCase()))
  return list.sort((a,b) => b.createdAt - a.createdAt)
}

export const getProduct = async (id) => {
  const snap = await getDoc(doc(db, 'products', id))
  return snap.exists() ? { id: snap.id, ...snap.data() } : null
}

export const updateProduct = (id, data) => updateDoc(doc(db, 'products', id), data)

export const deleteProduct = (id) => deleteDoc(doc(db, 'products', id))

export const getMyProducts = async (ownerId) => {
  const snapshot = await getDocs(productsRef)
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() })).filter(p => p.ownerId === ownerId)
}
