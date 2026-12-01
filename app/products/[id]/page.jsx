import { notFound } from 'next/navigation'
import ProductDetail from '@/components/product-detail'
import { products } from '@/lib/products'

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }))
}

export async function generateMetadata({ params }) {
  const { id } = await params
  const product = products.find((item) => item.id === id)
  if (!product) return { title: 'Product not found | LUMÉ SKIN' }
  return {
    title: `${product.name} | LUMÉ SKIN`,
    description: product.longDescription,
  }
}

export default async function ProductPage({ params }) {
  const { id } = await params
  const product = products.find((item) => item.id === id)
  if (!product) notFound()
  return <ProductDetail product={product} />
}
