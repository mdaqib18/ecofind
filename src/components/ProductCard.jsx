import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className="card p-4 flex flex-col"
    >
      <img
        src={product.imageUrl || '/placeholder.png'}
        alt={product.title}
        className="rounded-xl object-cover h-40 w-full"
      />
      <h3 className="mt-3 text-lg font-semibold text-gray-800 line-clamp-1">{product.title}</h3>
      <p className="text-brand font-bold mt-1">₹{product.price}</p>
      <Link to={`/product/${product.id}`} className="mt-3 btn btn-primary text-center">View Details</Link>
    </motion.div>
  )
}
