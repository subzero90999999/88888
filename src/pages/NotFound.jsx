import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main>
      <h1>404</h1>
      <p>Страница не найдена.</p>
      <p>
        <Link to="/">Вернуться на Home</Link>
      </p>
    </main>
  )
}