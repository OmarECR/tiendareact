import { useEffect, useMemo, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { getProducts } from '../services/productService'
import { ProductCard } from '../components/ProductCard'
import { Cart } from '../components/Cart'
import { CheckoutModal } from '../components/CheckoutModal'
import { useCart } from '../context/CartContext'

export function Home() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)

  const { cart } = useCart()

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts()
        setProducts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
  }, [products, search])

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <main>
      <div className="page-top">
        <header className="page-header">
          <div></div>

          <div className="page-title">
            <h1>Tienda React 19</h1>
            <p>Explora productos obtenidos desde Fake Store API.</p>
          </div>

          <button className="cart-icon-button" onClick={() => setShowCart(true)}>
            <ShoppingBag size={22} />
            {totalItems > 0 && <span>{totalItems}</span>}
          </button>
        </header>

        <section className="search-container">
          <input
            type="text"
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </section>
      </div>

      <section className="products-section">
        {loading && <p className="center-text">Cargando productos...</p>}
        {error && <p className="error center-text">{error}</p>}

        {!loading && filteredProducts.length === 0 && (
          <p className="center-text">No se encontraron productos.</p>
        )}

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </section>

      {showCart && (
        <div className="modal-overlay">
          <Cart
            onClose={() => setShowCart(false)}
            onCheckout={() => {
              setShowCart(false)
              setShowCheckout(true)
            }}
          />
        </div>
      )}

      {showCheckout && (
        <CheckoutModal onClose={() => setShowCheckout(false)} />
      )}
    </main>
  )
}