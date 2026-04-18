import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export default function Product({ addToCart }) {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Сервер вернул ошибку')
        }
        return response.json()
      })
      .then((data) => {
        setProduct(data)
      })
      .catch(() => {
        setError('Не удалось загрузить данные товара.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return <p>Загрузка товара...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  if (!product) {
    return <p>Товар не найден.</p>
  }

  return (
    <main>
      <h1>Product</h1>
      <div className="product-detail">
        <img src={product.image} alt={product.title} />
        <div>
          <h2>{product.title}</h2>
          <p className="product-category">Категория: {product.category}</p>
          <p className="product-price">Цена: {product.price.toFixed(2)} $</p>
          <p>{product.description}</p>
          <button type="button" onClick={() => addToCart(product)}>
            Добавить в корзину
          </button>
          <p>
            <Link to="/">← Вернуться на Home</Link>
          </p>
        </div>
      </div>
    </main>
  )
}