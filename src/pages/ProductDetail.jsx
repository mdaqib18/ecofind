import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProduct } from '../services/productService.js'
import { useCart } from '../context/CartContext.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const { addToCart } = useCart()

  useEffect(() => {
    (async () => {
      const p = await getProduct(id)
      setProduct(p)
    })()
  }, [id])

  if (!product) return <div className="text-center py-20">Loading...</div>

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <img src={product.imageUrl || '/placeholder.png'} className="w-full h-80 object-cover rounded-2xl" />
      <div>
        <h1 className="text-2xl font-semibold">{product.title}</h1>
        <div className="mt-2 text-brand font-bold text-xl">₹{product.price}</div>
        <div className="mt-1 text-sm text-gray-500">Category: {product.category}</div>
        <p className="mt-4 text-gray-700">{product.description}</p>
        <button className="btn btn-primary mt-6" onClick={() => addToCart(product.id)}>Add to Cart</button>
      </div>
    </div>
  )
}
