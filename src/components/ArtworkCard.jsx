import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export function ArtworkCard({ artwork, index = 0, shop = false, onSelect }) {
  const content = <>
    <span className="artwork-image"><img src={artwork.image} alt={`Acrylic painting “${artwork.title}” by Ayaz Ekici`} loading={index < 2 ? 'eager' : 'lazy'} decoding="async" /><span className="artwork-open" aria-hidden="true"><ArrowUpRight size={17} /></span></span>
    <span className="artwork-card-copy"><span><b>{artwork.title}</b><small>{shop ? `${artwork.medium} · ${artwork.size}` : artwork.size}</small></span>{shop && <span className={`status-badge status-${artwork.status}`}>{artwork.status}</span>}</span>
  </>
  return onSelect ? <button className="artwork-card" type="button" onClick={() => onSelect(index)} aria-label={`Open ${artwork.title}`}>{content}</button> : <Link className="artwork-card" to={`/shop/${artwork.slug}`}>{content}</Link>
}
