import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section>
      <h2>Page not found</h2>
      <p>The requested route does not exist.</p>
      <Link to="/shop">Back to shop</Link>
    </section>
  )
}
