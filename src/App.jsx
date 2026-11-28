import { lazy, Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout'

const AnimatedRoutes = lazy(() => import('./components/AnimatedRoutes'))

export default function App() {
  return <BrowserRouter><SiteLayout><Suspense fallback={<div className="route-loading" aria-label="Loading page" />}><AnimatedRoutes /></Suspense></SiteLayout></BrowserRouter>
}
