import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { PageMeta } from './PageMeta'

const loadPage = (name) => lazy(() => import('../pages').then((pages) => ({ default: pages[name] })))
const HomePage = loadPage('HomePage')
const AboutPage = loadPage('AboutPage')
const GalleryPage = loadPage('GalleryPage')
const ShopPage = loadPage('ShopPage')
const ArtworkDetailPage = loadPage('ArtworkDetailPage')
const ExhibitionsPage = loadPage('ExhibitionsPage')
const ResumePage = loadPage('ResumePage')
const ContactPage = loadPage('ContactPage')
const NotFoundPage = loadPage('NotFoundPage')

export default function AnimatedRoutes() {
  const location = useLocation()
  return <><PageMeta /><AnimatePresence mode="wait" initial={false}><motion.div key={location.pathname} className="route-transition" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.24, ease: 'easeOut' }}><Suspense fallback={<div className="route-loading" aria-label="Loading page" />}><Routes location={location}>
    <Route path="/" element={<HomePage />} /><Route path="/about" element={<AboutPage />} /><Route path="/gallery" element={<GalleryPage />} /><Route path="/shop" element={<ShopPage />} /><Route path="/shop/:slug" element={<ArtworkDetailPage />} /><Route path="/exhibitions" element={<ExhibitionsPage />} /><Route path="/resume" element={<ResumePage />} /><Route path="/contact" element={<ContactPage />} /><Route path="*" element={<NotFoundPage />} />
  </Routes></Suspense></motion.div></AnimatePresence></>
}
