import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import { Header, Footer, FloatingWhatsApp } from './components/Site'

const Home = lazy(() => import('./pages/Home'))
const ShopModule = lazy(() => import('./pages/Shop'))
const ProductDetail = lazy(() => import('./pages/Shop').then(m => ({ default: m.ProductDetail })))
const About = lazy(() => import('./pages/Content').then(m => ({ default: m.About })))
const IngredientsPage = lazy(() => import('./pages/Content').then(m => ({ default: m.IngredientsPage })))
const ConditionsPage = lazy(() => import('./pages/Content').then(m => ({ default: m.ConditionsPage })))
const AgentsPage = lazy(() => import('./pages/Content').then(m => ({ default: m.AgentsPage })))
const ContactPage = lazy(() => import('./pages/Content').then(m => ({ default: m.ContactPage })))
const PrivacyPage = lazy(() => import('./pages/Legal').then(m => ({ default: m.PrivacyPage })))
const TermsPage = lazy(() => import('./pages/Legal').then(m => ({ default: m.TermsPage })))
const Admin = lazy(() => import('./pages/Admin'))

function ScrollTop(){const location=useLocation();useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[location.pathname,location.search]);return null}
function PublicLayout(){return <><Header/><Suspense fallback={<div className="route-loading" role="status">Loading Herbal Alive…</div>}><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/shop" element={<ShopModule/>}/><Route path="/shop/:slug" element={<ProductDetail/>}/><Route path="/ingredients" element={<IngredientsPage/>}/><Route path="/conditions" element={<ConditionsPage/>}/><Route path="/agents" element={<AgentsPage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="/privacy" element={<PrivacyPage/>}/><Route path="/terms" element={<TermsPage/>}/><Route path="*" element={<main className="not-found wrap"><p className="eyebrow">404 · Not found</p><h1>That page seems<br/><em>to have wandered.</em></h1><a className="button button-dark" href="/">Return home</a></main>}/></Routes></Suspense><Footer/><FloatingWhatsApp/></>}
export default function App(){return <BrowserRouter basename={import.meta.env.BASE_URL}><ScrollTop/><Suspense fallback={<div className="route-loading" role="status">Loading Herbal Alive…</div>}><Routes><Route path="/admin/*" element={<Admin/>}/><Route path="*" element={<PublicLayout/>}/></Routes></Suspense></BrowserRouter>}
