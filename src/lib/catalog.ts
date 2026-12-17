import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export type Product = {
  slug: string
  name: string
  category: string
  size: string
  price: number
  description: string
  image: string
  ingredients: string[]
  featured?: boolean
  available?: boolean
}

// Current public reference catalogue; confirm prices, sizes and label copy before launch.
export const products: Product[] = [
  { slug: 'herbal-tonic', name: 'Alpha Herbal Tonic', category: 'Wellness', size: '250 mL', price: 250, image: '/assets/tonic-botanical.webp', featured: true, description: 'A daily botanical tonic formulated with botanical oils and extracts. See the current label for approved use and full formula.', ingredients: ['Chrysanthemum oil', 'Geranium oil', 'Peppermint oil', 'Neem oil', 'Oregano oil', 'Lemongrass oil', 'Citronella oil', 'Cedarwood oil', 'Cinnamon oil', 'Clove oil', 'Garlic extract', 'Processed kelp', 'Coconut oil'] },
  { slug: 'skin-relief-spray', name: 'Alpha Herbal Skin Relief Spray', category: 'Skin care', size: '150 mL', price: 180, image: '/assets/skin-spray-botanical.webp', featured: true, description: 'A fine botanical mist for irritated and sensitive skin. The spray offers a cooling sensation and reaches tender areas without rubbing.', ingredients: ['Coconut oil', 'Cedarwood oil', 'Chrysanthemum oil', 'Cinnamon oil', 'Geranium oil', 'Corn oil', 'Neem oil', 'Garlic extracts'] },
  { slug: 'skin-relief-cream', name: 'Alpha Herbal Skin Relief Cream', category: 'Skin care', size: '100 g', price: 250, image: '/assets/skin-cream-botanical.webp', description: 'A rich botanical moisturising cream for everyday skin care. Confirm approved label copy and use instructions before publication.', ingredients: ['Coconut oil', 'Cedarwood oil', 'Chrysanthemum oil', 'Cinnamon oil', 'Geranium oil', 'Corn oil', 'Neem oil', 'Garlic extracts'] },
  { slug: 'pain-relief-spray', name: 'Alpha Herbal Pain Relief Spray', category: 'Muscle & joint care', size: '150 mL', price: 180, image: '/assets/pain-spray-botanical.webp', featured: true, description: 'A topical botanical spray with menthol and camphor. See the current product label for approved use and directions.', ingredients: ['Chrysanthemum oil', 'Geranium oil', 'Peppermint oil', 'Neem oil', 'Oregano oil', 'Lemongrass oil', 'Citronella oil', 'Cedarwood oil', 'Cinnamon oil', 'Clove oil', 'Garlic extract', 'Processed kelp', 'Coconut oil', 'Menthol', 'Camphor'] },
  { slug: 'pain-relief-rub', name: 'Alpha Herbal Pain Relief Rub', category: 'Muscle & joint care', size: '100 g', price: 280, image: '/assets/pain-rub-botanical.webp', description: 'A topical rub blending botanical oils with menthol and camphor for massage over tired muscles and stiff joints.', ingredients: ['Chrysanthemum oil', 'Geranium oil', 'Peppermint oil', 'Neem oil', 'Oregano oil', 'Lemongrass oil', 'Citronella oil', 'Cedarwood oil', 'Cinnamon oil', 'Clove oil', 'Garlic extract', 'Processed kelp', 'Coconut oil', 'Menthol', 'Camphor'] },
]

export function useCatalogProducts() {
  const [items, setItems] = useState(products)
  useEffect(() => {
    if (!supabase) return
    const client = supabase
    let active = true
    void supabase.from('products').select('slug,name,description,price_cents,size,is_available,is_featured,category:product_categories(name),product_images(storage_path,alt_text,display_order),details').eq('is_published', true).order('is_featured', { ascending: false }).then(({ data, error }) => {
      if (!active) return
      if (error || !data?.length) { setItems([]); return }
      const loaded = data.map((row) => {
        const category = row.category as unknown as { name: string } | null
        const images = (row.product_images as unknown as { storage_path: string; alt_text: string; display_order: number }[] | null) ?? []
        const image = [...images].sort((a,b)=>a.display_order-b.display_order)[0]
        const imgUrl = image && client.storage.from('product-images').getPublicUrl(image.storage_path).data.publicUrl
        const details = (row.details as { ingredients?: string[]; image_path?: string } | null) ?? {}
        return { slug: row.slug, name: row.name, category: category?.name ?? 'Products', size: row.size ?? 'Size to be confirmed', price: (row.price_cents ?? 0) / 100, description: row.description, image: imgUrl || (typeof details.image_path === 'string' ? details.image_path : '/assets/product-placeholder.svg'), ingredients: details.ingredients ?? [], featured: row.is_featured, available: row.is_available } as Product
      })
      setItems(loaded)
    })
    return () => { active = false }
  }, [])
  return items
}

export const categories = ['All products', ...new Set(products.map((p) => p.category))]
export const zar = (price: number) => new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 0 }).format(price)

export function whatsappUrl(message: string) {
  const number = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '')
  if (!number) return `mailto:?subject=${encodeURIComponent('Alpha Herbal enquiry')}&body=${encodeURIComponent(`${message}\n\n[WhatsApp number to be configured before launch]`)}`
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function productOrderMessage(product: Product, quantity: number) {
  return `Hello Alpha Herbal,\n\nI would like to enquire about placing an order.\n\nProduct: ${product.name}\nQuantity: ${quantity}\nListed Price: ${zar(product.price)} each\nProduct page: ${typeof window !== 'undefined' ? `${window.location.origin}/shop/${product.slug}` : `/shop/${product.slug}`}\n\nPlease assist me with availability and the ordering process.\n\nThank you.`
}

export const ingredientCategories = [
  { slug: 'flowers', name: 'Flowers' },
  { slug: 'herbs-and-grasses', name: 'Herbs, leaves & grasses' },
  { slug: 'woods-and-resins', name: 'Woods & resins' },
  { slug: 'spices-and-extracts', name: 'Spices & garlic extract' },
  { slug: 'oils-and-seaweed', name: 'Plant oils, corn extract & seaweed' },
  { slug: 'topical-ingredients', name: 'Menthol & camphor' },
] as const

const ingredientDirectory = [
  ['Chrysanthemum oil','chrysanthemum','flowers','chrysanthemum.webp'], ['Geranium oil','geranium','flowers','geranium.webp'],
  ['Peppermint oil','peppermint','herbs-and-grasses','peppermint.webp'], ['Oregano oil','oregano','herbs-and-grasses','oregano.webp'], ['Neem oil','neem','herbs-and-grasses','neem.webp'], ['Lemongrass oil','lemongrass','herbs-and-grasses','lemongrass.webp'], ['Citronella oil','citronella','herbs-and-grasses','citronella.webp'],
  ['Cedarwood oil','cedarwood','woods-and-resins','cedarwood.webp'], ['Frankincense oil','frankincense','woods-and-resins','frankincense.webp'], ['Myrrh oil','myrrh','woods-and-resins','myrrh.webp'],
  ['Cinnamon oil','cinnamon','spices-and-extracts','cinnamon.webp'], ['Clove oil','clove','spices-and-extracts','clove.webp'], ['Garlic extract','garlic','spices-and-extracts','garlic.webp'],
  ['Coconut oil','coconut','oils-and-seaweed','coconut.webp'], ['Corn oil','corn-oil','oils-and-seaweed','corn-oil.webp'], ['Corn extract','corn-extract','oils-and-seaweed','corn-extract.webp'], ['Processed kelp','kelp','oils-and-seaweed','kelp.webp'],
  ['Menthol','menthol','topical-ingredients','menthol.webp'], ['Camphor','camphor','topical-ingredients','camphor.webp'],
] as const

export const ingredients = ingredientDirectory.map(([name,slug,category,image]) => ({
  name, slug, category, image: `/assets/ingredients/${image}`,
  products: products.filter(product => product.ingredients.some(item => item.toLowerCase().startsWith(name.toLowerCase()))).map(product => product.name),
}))
