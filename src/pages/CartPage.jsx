import QuantityControl from '../components/QuantityControl.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart.js'
import Button from '../components/Button.jsx'
import ProductImage from '../components/ProductImage.jsx'
import Modal from '../components/Modal.jsx'
import { formatPrice } from '../utils.js'
import { getCartItemKey } from '../data/productSizes.js'
import SizeSelector from '../components/SizeSelector.jsx'

export default function CartPage() {
  usePageTitle('Корзина')
  const { cartItems, removeFromCart, updateQuantity, updateSize, clearCart, totalCount, totalPrice } = useCart()
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const closeConfirm = useCallback(() => setIsConfirmOpen(false), [])
  const needsSize = cartItems.some((item) => !item.size)

  const handleClear = () => {
    clearCart()
    setIsConfirmOpen(false)
  }


  if (cartItems.length === 0) {
    return (
      <section className="empty">
        <h1 className="page-title">Корзина пуста</h1>
        <p>Добавьте что-нибудь из каталога.</p>
        <Link to="/catalog" className="btn btn--primary">Перейти в каталог</Link>
      </section>
    )
  }

  return (
    <section>
      <h1 className="page-title">Корзина</h1>

      <ul className="cart-list">
        {cartItems.map((item) => (
          <li key={getCartItemKey(item)} className="cart-row">
            <ProductImage product={item} decorative className="cart-row__image" />
            <div className="cart-row__info">
              <h3 className="card__title">{item.name}</h3>
              <span className="card__category">{item.category}</span>
              <SizeSelector compact name={item.name} value={item.size || ''}
                onChange={(size) => updateSize(getCartItemKey(item), size)} />
              <span>{formatPrice(item.price)}</span>
            </div>
            <QuantityControl value={item.quantity} onChange={(quantity) => updateQuantity(getCartItemKey(item), quantity)} />
            <strong className="cart-row__sum">{formatPrice(item.price * item.quantity)}</strong>
            <button type="button" className="chip cart-row__remove" onClick={() => removeFromCart(getCartItemKey(item))}>Удалить</button>
          </li>
        ))}
      </ul>

      <div className="cart-total">
        <p>Товаров: {totalCount}</p>
        <p className="cart-total__sum">Итого: {formatPrice(totalPrice)}</p>
        <div className="cart-total__actions">
          <Button variant="outline" onClick={() => setIsConfirmOpen(true)}>Очистить корзину</Button>
          {needsSize ? (
            <p role="status">Выберите размер для всех товаров перед оформлением.</p>
          ) : (
            <Link to="/checkout" className="btn btn--primary">Оформить заказ</Link>
          )}
        </div>
      </div>

      <Modal isOpen={isConfirmOpen} onClose={closeConfirm} title="Очистить корзину?">
        <p className="page-text">Все товары будут удалены. Это действие нельзя отменить.</p>
        <div className="form-actions" style={{ marginTop: 24 }}>
          <Button onClick={handleClear}>Очистить</Button>
          <Button variant="outline" onClick={closeConfirm}>Отмена</Button>
        </div>
      </Modal>
    </section>
  )
}

