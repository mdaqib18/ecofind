import { useState } from 'react'
import { addProduct } from '../services/productService.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function AddProduct() {
  const { user } = useAuth()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Electronics')
  const [price, setPrice] = useState('')
  const [image, setImage] = useState(null)
  const [msg, setMsg] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    const data = {
      title, description, category, price: Number(price),
      ownerId: user.uid, ownerName: user.displayName || ''
    }
    await addProduct(data, image)
    setMsg('Product added!')
    setTitle(''); setDescription(''); setPrice(''); setImage(null)
  }

  return (
    <div className="max-w-2xl mx-auto card p-6">
      <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <input className="w-full border rounded-xl px-3 py-2" placeholder="Product Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <select className="w-full border rounded-xl px-3 py-2" value={category} onChange={e=>setCategory(e.target.value)}>
          <option>Electronics</option><option>Furniture</option><option>Clothing</option><option>Books</option><option>Home</option>
        </select>
        <textarea className="w-full border rounded-xl px-3 py-2" placeholder="Description" rows="4" value={description} onChange={e=>setDescription(e.target.value)} />
        <input className="w-full border rounded-xl px-3 py-2" type="number" placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} />
        <input className="w-full border rounded-xl px-3 py-2" type="file" onChange={e=>setImage(e.target.files[0])} />
        <button className="btn btn-primary">Submit Listing</button>
      </form>
      {msg && <div className="text-green-600 mt-3">{msg}</div>}
    </div>
  )
}
