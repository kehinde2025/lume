'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronRight, Leaf, Minus, Plus, ShoppingBag, ShoppingCart, Star, X } from 'lucide-react'
import { formatNaira, products } from '@/lib/products'
import useCart from '@/lib/use-cart'
import CartDrawer from '@/components/cart-drawer'

function DetailBrand() {
  return <Link className="detail-brand" href="/" aria-label="Lumé Skin home"><Leaf size={29} fill="currentColor" strokeWidth={1.3} /><span><strong>LUMÉ SKIN</strong><em>Nature knows your skin.</em></span></Link>
}

function DetailHeader({ cartCount, onOpenCart }) {
  return <header className="detail-header"><DetailBrand /><nav aria-label="Product navigation"><Link href="/#shop">Shop</Link><Link href="/#story">Our story</Link><Link href="/#reviews">Reviews</Link></nav><button className="detail-cart-button" onClick={onOpenCart} aria-label={`Open shopping bag, ${cartCount} items`}><ShoppingCart size={20} /><span>Bag</span><b>{cartCount}</b></button></header>
}

function DetailToast({ message, onClose }) {
  if (!message) return null
  return <div className="toast-message" role="status"><span><Check size={15} /></span>{message}<button aria-label="Dismiss notification" onClick={onClose}><X size={15} /></button></div>
}

export default function ProductDetail({ product }) {
  const { cart, cartCount, addToCart, changeQuantity, removeFromCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [toast, setToast] = useState('')
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).concat(products.filter((item) => item.category !== product.category)).slice(0, 3)

  useEffect(() => {
    document.body.classList.toggle('drawer-open', cartOpen || checkoutOpen)
    return () => document.body.classList.remove('drawer-open')
  }, [cartOpen, checkoutOpen])

  function handleAddToCart() {
    addToCart(product, quantity)
    setToast(`${quantity} × ${product.name} added to your bag`)
  }

  return <>
    <DetailHeader cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
    <main className="detail-main">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} /><Link href="/#shop">Shop</Link><ChevronRight size={13} /><Link href="/#categories">{product.category}</Link><ChevronRight size={13} /><span aria-current="page">{product.name}</span></nav>
      <section className="detail-layout">
        <div className="detail-visual"><div className="detail-image-stage"><img src={product.image} alt={product.name} /><span className="detail-image-note"><Leaf size={14} /> Naturally considered skincare</span></div><div className="detail-image-caption"><span>01 / BOTANICAL SKINCARE</span><span>Made with care, always.</span></div></div>
        <div className="detail-copy"><span className="mini-label">{product.category.toUpperCase()} · LUMÉ BOTANICALS</span><h1>{product.name}</h1><div className="detail-rating"><span className="rating-stars" aria-label={`${product.rating} out of 5 stars`}><Star size={14} fill="currentColor" /> {product.rating}</span><Link href="/#reviews">({product.reviews} reviews)</Link></div><p className="detail-summary">{product.longDescription}</p><div className="detail-price-row"><strong>{formatNaira(product.price)}</strong><span>{product.size}</span>{product.badge && <span className="detail-badge">{product.badge}</span>}</div><p className="detail-delivery"><Leaf size={15} /> Gentle care, thoughtfully made for your everyday ritual.</p><div className="detail-purchase"><div className="detail-quantity" aria-label="Quantity"><button aria-label="Decrease quantity" onClick={() => setQuantity((current) => Math.max(1, current - 1))}><Minus size={14} /></button><span aria-live="polite">{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity((current) => current + 1)}><Plus size={14} /></button></div><button className="detail-add-button" onClick={handleAddToCart}><ShoppingBag size={17} /> Add to bag · {formatNaira(product.price * quantity)}</button></div><div className="detail-benefits"><span className="mini-label">A LITTLE MORE ABOUT IT</span><ul>{product.benefits.map((benefit) => <li key={benefit}><Check size={15} /> {benefit}</li>)}</ul></div><div className="detail-accordions"><details open><summary>How to use</summary><p>{product.howToUse}</p></details><details><summary>Ingredients</summary><p>{product.ingredients}</p></details><details><summary>Good to know</summary><p>Thoughtfully formulated for a gentle daily ritual. For external use only. Patch test before first use.</p></details></div></div>
      </section>
      <section className="detail-note"><span className="mini-label">THE LUMÉ PROMISE</span><h2>Good care should feel like coming home to your skin.</h2><p>Thoughtful formulas, nature-inspired ingredients, and rituals made to fit real life.</p></section>
      <section className="related-products"><div className="related-heading"><div><span className="mini-label">FIND YOUR RITUAL</span><h2>You may also love</h2></div><Link href="/#shop" className="text-link">Explore all products <ArrowRight size={15} /></Link></div><div className="product-grid">{related.map((item) => <article className="product-card" key={item.id}><div className="product-image-wrap"><Link className="product-image-link" href={`/products/${item.id}`} aria-label={`View ${item.name}`}><img src={item.image} alt={item.name} loading="lazy" /></Link>{item.badge && <span className="product-badge">{item.badge}</span>}</div><div className="product-info"><span className="product-category">{item.category}</span><h3><Link href={`/products/${item.id}`}>{item.name}</Link></h3><div className="rating"><Star size={12} fill="currentColor" /> {item.rating} <span className="review-count">({item.reviews} reviews)</span></div><div className="product-bottom"><strong>{formatNaira(item.price)}</strong><Link className="add-button" href={`/products/${item.id}`}>Discover <ArrowRight size={14} /></Link></div></div></article>)}</div></section>
      <div className="detail-back-link"><Link href="/#shop"><ArrowLeft size={15} /> Back to all skincare</Link></div>
    </main>
    <footer className="detail-footer"><DetailBrand /><p>© 2026 LUMÉ SKIN · Nature knows your skin.</p><Link href="/#newsletter">Stay in the glow <ArrowRight size={14} /></Link></footer>
    {cartOpen && <CartDrawer cart={cart} onClose={() => setCartOpen(false)} onChange={changeQuantity} onRemove={removeFromCart} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true) }} />}
    {checkoutOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false) }}><section className="story-modal checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title"><button className="modal-close icon-button" aria-label="Close checkout" onClick={() => setCheckoutOpen(false)}><X /></button><span className="mini-label">DEMO CHECKOUT</span><h2 id="checkout-title">Your glow is almost here.</h2><p>This is a frontend demo. Checkout and payment are not enabled yet, and no order has been placed.</p><button className="button button-green" onClick={() => setCheckoutOpen(false)}>Back to shopping <ArrowRight size={16} /></button></section></div>}
    <DetailToast message={toast} onClose={() => setToast('')} />
  </>
}
