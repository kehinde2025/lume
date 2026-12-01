'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowDownRight, ArrowRight, Check, ChevronDown, CircleUserRound, Flower2, Leaf, Menu, Play, Plus, Search, ShieldCheck, ShoppingBag, ShoppingCart, Sparkles, Sprout, Star, X } from 'lucide-react'
import { categories, formatNaira, products } from '@/lib/products'
import CartDrawer from '@/components/cart-drawer'
import useCart from '@/lib/use-cart'

function Brand({ light = false }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="#home" aria-label="Lumé Skin home"><span className="brand-mark"><Leaf size={31} fill="currentColor" strokeWidth={1.3} /></span><span><strong>LUMÉ SKIN</strong><em>Nature knows your skin.</em></span></a>
}

function Navbar({ cartCount, onOpenCart, search, onSearch }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="site-header"><div className="nav-wrap"><Brand /><button className="mobile-toggle icon-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button><nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation"><a href="#home" onClick={() => setMenuOpen(false)}>Home</a><a href="#shop" onClick={() => setMenuOpen(false)}>Shop <ChevronDown size={14} /></a><a href="#story" onClick={() => setMenuOpen(false)}>About</a><a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a><a href="#ingredients" onClick={() => setMenuOpen(false)}>Journal</a><a href="#newsletter" onClick={() => setMenuOpen(false)}>Contact</a></nav><div className="nav-actions"><label className="search-box"><Search size={17} /><input aria-label="Search products" placeholder="Search products..." value={search} onChange={(event) => onSearch(event.target.value)} /></label><button className="icon-button account-button" aria-label="Account"><CircleUserRound /></button><button className="icon-button cart-trigger" aria-label={`Open shopping bag, ${cartCount} items`} onClick={onOpenCart}><ShoppingCart /><span className="cart-count">{cartCount}</span></button></div></div></header>
}

function Hero() {
  const [storyOpen, setStoryOpen] = useState(false)
  return <section id="home" className="hero"><div className="hero-image" /><div className="hero-shade" /><div className="hero-content"><div className="eyebrow"><span /> NATURAL · ORGANIC · RADIANT</div><h1>Let Nature Bring Out<br />Your <i>Natural Glow.</i></h1><p>Thoughtfully crafted skincare inspired by nature,<br className="desktop-break" /> made to nourish your skin and celebrate your beauty.</p><div className="hero-buttons"><a className="button button-lime" href="#shop">Shop now <ArrowRight size={17} /></a><button className="button button-ghost" onClick={() => setStoryOpen(true)}><span className="play-mark" aria-hidden="true"><Play size={8} fill="currentColor" strokeWidth={1.5} /></span> Watch story</button></div></div><a className="hero-scroll" href="#categories">Discover <ArrowDownRight size={17} /></a>{storyOpen && <div className="modal-backdrop" role="presentation" onClick={() => setStoryOpen(false)}><section className="story-modal" role="dialog" aria-modal="true" aria-labelledby="story-title" onClick={(event) => event.stopPropagation()}><button className="modal-close icon-button" aria-label="Close story" onClick={() => setStoryOpen(false)}><X /></button><span className="mini-label">A NOTE FROM LUMÉ</span><h2 id="story-title">Beauty, grown with care.</h2><p>We believe the best skincare begins with respect for your skin and the natural world. Every LUMÉ formula brings thoughtful botanicals together with proven care, for a ritual that feels as good as it works.</p><a className="text-link" href="#story" onClick={() => setStoryOpen(false)}>Meet our philosophy <ArrowRight size={16} /></a></section></div>}</section>
}

function SectionHeading({ eyebrow, title, subtitle }) { return <div className="section-heading"><span className="heading-rule" /><div>{eyebrow && <span className="mini-label">{eyebrow}</span>}<h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div><span className="heading-rule" /></div> }

function CategorySection({ selected, onSelect }) {
  return <section className="category-section" id="categories"><SectionHeading title="Shop by Category" subtitle="Find the perfect care for your skin." /><div className="category-grid">{categories.map((category, index) => <button className={`category-card ${selected === category.name ? 'category-active' : ''}`} key={category.name} onClick={() => { onSelect(selected === category.name ? '' : category.name); document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' }) }}><span className="category-image"><img src={category.image} alt={`${category.name} skincare`} loading="lazy" /><span className="category-number">0{index + 1}</span></span><strong>{category.name}</strong><span className="category-note">{category.note}</span></button>)}</div></section>
}

function ProductCard({ product, onAdd }) {
  return <article className="product-card"><div className="product-image-wrap"><Link className="product-image-link" href={`/products/${product.id}`} aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" /></Link>{product.badge && <span className="product-badge">{product.badge}</span>}<button className="quick-add" aria-label={`Add ${product.name} to bag`} onClick={() => onAdd(product)}><Plus size={18} /></button></div><div className="product-info"><span className="product-category">{product.category}</span><h3><Link href={`/products/${product.id}`}>{product.name}</Link></h3><p className="product-desc">{product.description}</p><div className="rating"><Star size={12} fill="currentColor" /> {product.rating} <span className="review-count">({product.reviews} reviews)</span></div><div className="product-bottom"><strong>{formatNaira(product.price)}</strong><button className="add-button" onClick={() => onAdd(product)}><ShoppingBag size={15} /> Add to bag</button></div></div></article>
}

function ProductSection({ selected, onSelect, query, onSearch, onAdd }) {
  const searchTerm = query.trim().toLowerCase()
  const filtered = products.filter((product) => (!selected || product.category === selected) && product.name.toLowerCase().includes(searchTerm))
  function showAllProducts(event) {
    event.preventDefault()
    onSelect('')
    onSearch('')
    document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' })
  }
  function clearSearch() {
    onSearch('')
    onSelect('')
  }
  return <section className="product-section" id="shop"><div className="product-heading-row"><div><span className="mini-label">THE LUMÉ EDIT</span><h2>{query ? 'Search results' : selected || 'Best Sellers'}</h2><p>Customer favourites, for naturally beautiful skin.</p></div><a className="text-link desktop-link" href="#shop" onClick={showAllProducts}>View all products <ArrowRight size={16} /></a></div><div className="product-search-row"><div className="product-search-box"><Search size={17} aria-hidden="true" /><label className="sr-only" htmlFor="product-list-search">Search products by name</label><input id="product-list-search" type="search" placeholder="Search all products by name..." value={query} onChange={(event) => onSearch(event.target.value)} />{query && <button type="button" aria-label="Clear product search" onClick={clearSearch}><X size={16} /></button>}</div></div>{filtered.length ? <div className="product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div> : <div className="no-results"><Search size={24} /><div><p>{query ? `No products match “${query}”.` : 'No products found in this category.'}</p><button className="clear-search-link" onClick={clearSearch}>{query ? 'Clear search' : 'View all products'}</button></div></div>}</section>
}

function PhilosophySection() {
  return <section className="philosophy" id="story"><div className="philosophy-photo"><img src="/lume-philosophy.png" alt="A woman enjoying a gentle, botanical skincare ritual" loading="lazy" /></div><div className="philosophy-copy"><span className="mini-label">OUR PHILOSOPHY</span><h2>Pure care.<br />Real results.</h2><p>At LUMÉ SKIN, we believe in the power of nature. Our skincare is crafted with natural ingredients, free from harsh chemicals, and designed to bring out your skin&apos;s natural radiance.</p><a className="button button-green" href="#ingredients">Our story <ArrowRight size={16} /></a></div><div className="promise-list"><div><Leaf /><span>Natural<br />ingredients</span></div><div><Flower2 /><span>Thoughtfully<br />made</span></div><div><Sprout /><span>Kind to<br />the planet</span></div><div><ShieldCheck /><span>Dermatologist<br />tested</span></div></div></section>
}

const ingredients = [
  { name: 'Aloe vera', note: 'Soothes & heals', image: '/ingredient-aloe.png' },
  { name: 'Green tea', note: 'Protects & renews', image: '/ingredient-greentea.png' },
  { name: 'Shea butter', note: 'Nourishes & softens', image: '/ingredient-shea.png' },
  { name: 'Chamomile', note: 'Calms & balances', image: '/ingredient-chamomile.png' },
]
function IngredientsSection() { return <section className="ingredients-section" id="ingredients"><div className="ingredient-intro"><span className="mini-label">NATURE&apos;S INGREDIENTS</span><h2>Powered by nature.</h2><p>From aloe vera to green tea, our formulas are rich in nature&apos;s best ingredients.</p><a className="ingredient-link" href="#shop">Explore ingredients <ArrowRight size={15} /></a></div><div className="ingredient-grid">{ingredients.map((item) => <article className="ingredient-card" key={item.name}><img src={item.image} alt={item.name} loading="eager" /><h3>{item.name}</h3><p>{item.note}</p></article>)}</div></section> }

const reviews = [
  { name: 'Sarah M.', quote: 'LUMÉ SKIN is amazing! My skin has never looked better. Highly recommended!', initials: 'SM' },
  { name: 'Chisom A.', quote: 'Natural, effective and gentle. Finally, a skincare brand I trust.', initials: 'CA' },
  { name: 'David K.', quote: 'Excellent products and fast delivery. My skin loves it!', initials: 'DK' },
]
function ReviewsSection() { return <section className="reviews-section" id="reviews"><div className="reviews-intro"><span className="mini-label">CUSTOMER REVIEWS</span><h2>Real people.<br />Real glow.</h2><p>See what our customers have to say about LUMÉ SKIN.</p></div><div className="review-grid">{reviews.map((review) => <article className="review-card" key={review.name}><span className="review-avatar" aria-hidden="true">{review.initials}</span><div><p className="review-quote">“{review.quote}”</p><div className="review-stars" aria-label="5 out of 5 stars"><span className="review-star-icons">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={11} fill="currentColor" />)}</span><span>— {review.name}</span></div></div></article>)}</div></section> }

function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  function submit(event) { event.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMessage('Please enter a valid email address.'); setSuccess(false); return } setMessage('You’re on the list. Look out for a little glow in your inbox.'); setSuccess(true); setEmail('') }
  return <section className="newsletter" id="newsletter"><div className="newsletter-icon"><Sparkles /></div><div className="newsletter-copy"><h2>Stay in the glow.</h2><p>Skincare notes, thoughtful rituals & a little something special.</p></div><form onSubmit={submit} className="newsletter-form" noValidate><label className="sr-only" htmlFor="newsletter-email">Your email address</label><input id="newsletter-email" type="email" autoComplete="email" placeholder="Enter your email address" value={email} onChange={(event) => setEmail(event.target.value)} aria-describedby="newsletter-feedback" aria-invalid={message && !success ? 'true' : undefined} /><button type="submit">Subscribe <ArrowRight size={16} /></button><span id="newsletter-feedback" className={`newsletter-message ${success ? 'message-success' : ''}`} role="status">{message}</span></form></section>
}

function Footer() { return <footer className="site-footer"><div className="footer-main"><Brand light /><nav aria-label="Footer navigation"><a href="#shop">Shop</a><a href="#story">Our story</a><a href="#reviews">Reviews</a><a href="#ingredients">Journal</a><a href="#newsletter">Contact</a></nav><div className="social-links"><a href="#newsletter" aria-label="Instagram">ig</a><a href="#newsletter" aria-label="Pinterest">p</a><a href="#newsletter" aria-label="TikTok">♪</a></div></div><div className="footer-bottom"><span>© 2026 LUMÉ SKIN. All rights reserved.</span><div><a href="#newsletter">Privacy</a><a href="#newsletter">Terms</a><span>Made with care for your skin.</span></div></div></footer> }


export default function LumeStorefront() {
  const { cart, cartCount, addToCart, changeQuantity, removeFromCart } = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const [selected, setSelected] = useState('')
  const [query, setQuery] = useState('')
  const [toast, setToast] = useState('')
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  useEffect(() => { if (!toast) return undefined; const timeout = window.setTimeout(() => setToast(''), 2500); return () => window.clearTimeout(timeout) }, [toast])
  useEffect(() => { document.body.classList.toggle('drawer-open', cartOpen || checkoutOpen); return () => document.body.classList.remove('drawer-open') }, [cartOpen, checkoutOpen])
  function handleAddToCart(product) { addToCart(product); setToast(`${product.name} added to your bag`) }
  return <><Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} search={query} onSearch={(value) => { setQuery(value); if (value) document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' }) }} /><main><Hero /><CategorySection selected={selected} onSelect={setSelected} /><ProductSection selected={selected} onSelect={setSelected} query={query} onSearch={setQuery} onAdd={handleAddToCart} /><PhilosophySection /><IngredientsSection /><ReviewsSection /><NewsletterSection /></main><Footer />{cartOpen && <CartDrawer cart={cart} onClose={() => setCartOpen(false)} onChange={changeQuantity} onRemove={removeFromCart} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true) }} />}{checkoutOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false) }}><section className="story-modal checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title"><button className="modal-close icon-button" aria-label="Close checkout" onClick={() => setCheckoutOpen(false)}><X /></button><span className="mini-label">DEMO CHECKOUT</span><h2 id="checkout-title">Your glow is almost here.</h2><p>This is a frontend demo. Checkout and payment are not enabled yet, and no order has been placed.</p><button className="button button-green" onClick={() => setCheckoutOpen(false)}>Back to shopping <ArrowRight size={16} /></button></section></div>}{toast && <div className="toast-message" role="status"><span><Check size={15} /></span>{toast}<button aria-label="Dismiss notification" onClick={() => setToast('')}><X size={15} /></button></div>}</>
}
