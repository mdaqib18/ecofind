import { createContext, useContext, useEffect, useState } from 'react'
import { getCart, addToCart as addToCartSvc, removeFromCart as removeFromCartSvc } from '../services/cartService.js'
import { useAuth } from './AuthContext.jsx'

const CartContext = createContext()

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [items, setItems] = useState([])

  useEffect(() => {
    (async () => {
      if (user) {
        const data = await getCart(user.uid)
        setItems(data)
      } else {
        setItems([])
      }
    })()
  }, [user])

  const addToCart = async (productId) => {
    if (!user) return
    const updated = await addToCartSvc(user.uid, productId)
    setItems(updated)
  }

  const removeFromCart = async (productId) => {
    if (!user) return
    const updated = await removeFromCartSvc(user.uid, productId)
    setItems(updated)
  }

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
