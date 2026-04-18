import { Link } from 'react-router-dom'

export default function Cart({ items }) {
  const total = items.reduce((sum, item) => sum + item.price, 0)

  return (
    <main>
      <h1>Cart</h1>
      <p>Ваша корзина</p>
      {items.length === 0 ? (
        <div>
          <p>Корзина пуста.</p>
          <p>
            <Link to="/">Перейти к товарам</Link>
          </p>
        </div>
      ) : (
        <div>
          <ul className="cart-list">
            {items.map((item, index) => (
              <li key={`${item.id}-${index}`}>
                <strong>{item.title}</strong> — {item.price.toFixed(2)} $
              </li>
            ))}
          </ul>
          <p className="cart-total">Итого: {total.toFixed(2)} $</p>
        </div>
      )}
    </main>
  )
}