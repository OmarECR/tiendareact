import { useState } from 'react'
import { useCart } from '../context/CartContext'

export function CheckoutModal({ onClose }) {
  const { total, clearCart } = useCart()
  const [paid, setPaid] = useState(false)

  const handlePayment = () => {
    setPaid(true)
    clearCart()
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        {!paid ? (
          <>
            <h2>Pago simulado</h2>
            <p>Estás a punto de pagar:</p>
            <strong className="modal-total">S/ {total.toFixed(2)}</strong>

            <input placeholder="Nombre del cliente" />
            <input placeholder="Número de tarjeta ficticia" />
            <input placeholder="CVV" />

            <button onClick={handlePayment}>Confirmar pago</button>
            <button className="secondary" onClick={onClose}>Cancelar</button>
          </>
        ) : (
          <>
            <h2>Pago realizado</h2>
            <p>Gracias por tu compra. Este pago fue simulado.</p>
            <button onClick={onClose}>Cerrar</button>
          </>
        )}
      </div>
    </div>
  )
}