import { useCallback, useState } from 'react'
import type { CartItem as CartItemType } from '../types'
import { CartItem } from './CartItem'

type Cart = CartItemType[]
export const ShoppingCart = () => {
  const [cart, setCart] = useState<Cart>([
    { id: 1, title: 'Футболка', count: 1 },
    { id: 2, title: 'Кепка', count: 2 },
  ])

  const incrementItemCount = useCallback((id: number) => {
    setCart((prevCart) =>
      prevCart.map((cartItem) =>
        id === cartItem.id
          ? {
              ...cartItem,
              count: cartItem.count + 1,
            }
          : cartItem
      )
    )
  }, [])

  const deleteCartItem = useCallback((id: number) => {
    setCart((prevCart) => prevCart.filter((cartItem) => id !== cartItem.id))
  }, [])

  const cleanCart = () => {
    setCart([])
  }

  return (
    <div style={{ marginTop: '30px' }}>
      <p style={{ fontWeight: 'bold' }}>Корзина товаров</p>
      <div>
        {cart.map((cartItem) => (
          <CartItem
            key={cartItem.id}
            cartItem={cartItem}
            deleteCartItem={deleteCartItem}
            incrementItemCount={incrementItemCount}
          />
        ))}
      </div>
      <button onClick={cleanCart} disabled={cart.length === 0}>
        Очистить корзину
      </button>
    </div>
  )
}
