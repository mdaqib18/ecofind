import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { getMyProducts, deleteProduct, updateProduct } from '../services/productService.js'

export default function MyListings() {
  const { user } = useAuth()
  const [products, setProducts] = useState([])

  const load = async () => {
    const list = await getMyProducts(user.uid)
    setProducts(list)
  }

  useEffect(() => { load() }, [])

  const onDelete = async (id) => {
    await deleteProduct(id)
    load()
  }

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">My Listings</h2>
      {products.length === 0 ? (
        <div className="text-gray-500">You have no listings yet.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {products.map(p => (
            <div key={p.id} className="card p-4">
              <img src={p.imageUrl || '/placeholder.png'} className="h-40 w-full object-cover rounded-xl" />
              <div className="mt-3 font-semibold">{p.title}</div>
              <div className="text-brand font-bold">₹{p.price}</div>
              <div className="flex gap-2 mt-3">
                <button onClick={() => onDelete(p.id)} className="btn bg-red-500 text-white">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
