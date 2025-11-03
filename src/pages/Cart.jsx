import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { getProduct } from '../services/productService.js'

export default function Cart() {
  const { items, removeFromCart } = useCart()
  const [list, setList] = useState([])

  useEffect(() => {
    (async () => {
      const loaded = await Promise.all(items.map(id => getProduct(id)))
      setList(loaded.filter(Boolean))
    })()
  }, [items])

  const total = list.reduce((sum, p) => sum + Number(p.price || 0), 0)

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold">Your Cart</h2>
      {list.length === 0 ? (
        <div className="text-gray-500">No items in cart.</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {list.map(p => (
              <div key={p.id} className="card p-4">
                <img src={p.imageUrl || '/placeholder.png'} className="h-40 w-full object-cover rounded-xl" />
                <div className="mt-3 font-semibold">{p.title}</div>
                <div className="text-brand font-bold">₹{p.price}</div>
                <button onClick={() => removeFromCart(p.id)} className="btn mt-3 bg-red-500 text-white">Remove</button>
              </div>
            ))}
          </div>
          <div className="card p-4 flex items-center justify-between">
            <div className="text-lg font-semibold">Total: ₹{total}</div>
            <button className="btn btn-primary">Checkout (mock)</button>
          </div>
        </>
      )}
    </div>
  )
}
