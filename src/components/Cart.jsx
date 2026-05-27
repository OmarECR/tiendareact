import { Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

export function Cart({ onCheckout, onClose }) {
  const { cart, removeFromCart, total } = useCart()

  return (
    <aside className="cart-modal">
      <div className="cart-header">
        <h2>Carrito de compras</h2>

        <button className="close-button" onClick={onClose}>
          <X size={20} />
        </button>
      </div>

      {cart.length === 0 ? (
        <p className="empty">Tu carrito está vacío.</p>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="cart-item-info">
                  <h4>{item.title}</h4>
                  <p>Cantidad: {item.quantity}</p>
                  <strong>S/ {(item.price * item.quantity).toFixed(2)}</strong>
                </div>

                <button
                  className="delete-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <span>Total:</span>
            <strong>S/ {total.toFixed(2)}</strong>
          </div>

          <button className="pay-button" onClick={onCheckout}>
            Simular pago
          </button>
        </>
      )}
    </aside>
  )
}