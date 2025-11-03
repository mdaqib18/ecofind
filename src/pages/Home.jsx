import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import { getProducts } from '../services/productService.js'

export default function Home() {
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState('All')
  const [keyword, setKeyword] = useState('')

  useEffect(() => {
    (async () => {
      const list = await getProducts(category, keyword)
      setProducts(list)
    })()
  }, [category, keyword])

  return (
    <div className="space-y-5">
      <div className="flex gap-3 items-center">
        <SearchBar value={keyword} onChange={setKeyword} />
        <CategoryFilter value={category} onChange={setCategory} />
      </div>

      {products.length === 0 ? (
        <div className="text-center text-gray-500 py-20">No products found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}
