import { ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

export function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <span className="category">{product.category}</span>

        <h3>{product.title}</h3>

        <p>{product.description.slice(0, 90)}...</p>
      </div>

      <div className="product-footer">
        <strong>S/ {product.price.toFixed(2)}</strong>

        <button onClick={() => addToCart(product)}>
          <ShoppingCart size={18} />
          Agregar
        </button>
      </div>
    </article>
  )
}