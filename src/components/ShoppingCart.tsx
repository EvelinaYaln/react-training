import { useState } from 'react'
type CartItem = {
  id: number
  title: string
  count: number
}
type Cart = CartItem[]
export const ShoppingCart = () => {
  const [cart, setCart] = useState<Cart>([
    { id: 1, title: 'Футболка', count: 1 },
    { id: 2, title: 'Кепка', count: 2 },
  ])

  const incrementItemCount = (id: number) => {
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
  }

  const deleteCartItem = (id: number) => {
    setCart((prevCart) => prevCart.filter((cartItem) => id !== cartItem.id))
  }

  const cleanCart = () => {
    setCart([])
  }

  return (
    <div style={{ marginTop: '30px' }}>
      <p style={{ fontWeight: 'bold' }}>Корзина товаров</p>
      <div>
        {cart.map((cartItem) => (
          <div
            key={cartItem.id}
            style={{ display: 'flex', gap: '10px', marginTop: '10px' }}
          >
            {cartItem.title} (Кол-во: {cartItem.count})
            <button onClick={() => incrementItemCount(cartItem.id)}>+1</button>
            <button onClick={() => deleteCartItem(cartItem.id)}>Удалить</button>
          </div>
        ))}
      </div>
      <button onClick={cleanCart} disabled={cart.length === 0}>
        Очистить корзину
      </button>
    </div>
  )
}
