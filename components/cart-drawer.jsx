'use client'

import { useEffect } from 'react'
import { ArrowRight, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { formatNaira } from '@/lib/products'

export default function CartDrawer({ cart, onClose, onChange, onRemove, onCheckout }) {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0)

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return <div className="cart-layer" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div className="cart-header"><div><span className="mini-label">YOUR RITUAL</span><h2 id="cart-title">Your bag <span>({totalItems})</span></h2></div><button className="icon-button" aria-label="Close shopping bag" onClick={onClose}><X /></button></div>{cart.length === 0 ? <div className="empty-cart"><span className="empty-icon"><ShoppingBag /></span><h3>Your bag is taking a little rest.</h3><p>Find something lovely for your skin.</p><button className="button button-green" onClick={onClose}>Continue shopping <ArrowRight size={16} /></button></div> : <><div className="cart-items">{cart.map((item) => <article className="cart-item" key={item.id}><img src={item.image} alt="" /><div className="cart-item-main"><span className="product-category">{item.category}</span><h3>{item.name}</h3><strong>{formatNaira(item.price)}</strong><div className="quantity-control"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => onChange(item.id, item.quantity - 1)}><Minus size={13} /></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => onChange(item.id, item.quantity + 1)}><Plus size={13} /></button></div></div><div className="cart-item-end"><strong>{formatNaira(item.price * item.quantity)}</strong><button className="remove-button" onClick={() => onRemove(item.id)}>Remove</button></div></article>)}</div><div className="cart-footer"><div className="subtotal-row"><span>Subtotal</span><strong>{formatNaira(subtotal)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="checkout-button" onClick={onCheckout}>Proceed to checkout <ArrowRight size={17} /></button><button className="continue-button" onClick={onClose}>Continue shopping</button></div></>}</aside></div>
}
