import { Link } from 'react-router-dom'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import type { Product } from '../lib/catalog'
import { productOrderMessage, whatsappUrl, zar } from '../lib/catalog'

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return <article className="product-card" style={{ animationDelay: `${index * 70}ms` }}>
    <Link className="product-image" to={`/shop/${product.slug}`}><img src={product.image} alt={product.name} loading="lazy"/>{product.available===false&&<span className="availability-badge">Enquire for availability</span>}<span className="image-arrow"><ArrowUpRight size={16}/></span></Link>
    <div className="product-info"><div className="product-overline"><span>{product.category}</span><span>{product.size}</span></div><h3><Link to={`/shop/${product.slug}`}>{product.name}</Link></h3><p className="product-desc">{product.description}</p><div className="product-bottom"><span className="price">{zar(product.price)}</span><Link to={`/shop/${product.slug}`} className="view-link">View details <ArrowUpRight size={14}/></Link></div><a className="order-link" href={whatsappUrl(productOrderMessage(product, 1))} target="_blank" rel="noreferrer"><MessageCircle size={15}/> Enquire on WhatsApp</a></div>
  </article>
}
