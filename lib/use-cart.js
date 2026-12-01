'use client'

import { useEffect, useMemo, useState } from 'react'
import { products } from './products'

const productById = new Map(products.map((product) => [product.id, product]))

export default function useCart() {
  const [cart, setCart] = useState([])
  const [cartReady, setCartReady] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem('lume-skin-cart') || '[]')
      if (Array.isArray(saved)) {
        const restored = saved.reduce((items, savedItem) => {
          const product = productById.get(savedItem?.id)
          if (!product || !Number.isInteger(savedItem.quantity) || savedItem.quantity < 1) return items
          const existing = items.find((item) => item.id === product.id)
          if (existing) existing.quantity += savedItem.quantity
          else items.push({ ...product, quantity: savedItem.quantity })
          return items
        }, [])
        setCart(restored)
      }
    } catch {
      setCart([])
    } finally {
      setCartReady(true)
    }
  }, [])

  useEffect(() => {
    if (cartReady) window.localStorage.setItem('lume-skin-cart', JSON.stringify(cart))
  }, [cart, cartReady])

  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart])

  function addToCart(product, quantity = 1) {
    const catalogProduct = productById.get(product.id)
    if (!catalogProduct || !Number.isInteger(quantity) || quantity < 1) return
    setCart((current) => {
      const existing = current.find((item) => item.id === catalogProduct.id)
      return existing
        ? current.map((item) => item.id === catalogProduct.id ? { ...item, quantity: item.quantity + quantity } : item)
        : [...current, { ...catalogProduct, quantity }]
    })
  }

  function changeQuantity(id, quantity) {
    if (quantity < 1) {
      setCart((current) => current.filter((item) => item.id !== id))
      return
    }
    setCart((current) => current.map((item) => item.id === id ? { ...item, quantity } : item))
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id))
  }

  return { cart, cartCount, addToCart, changeQuantity, removeFromCart }
}
