import { formatTimeInHelsinki } from '../calendar/dateUtils'
import { findCheapest, formatPrice, sortByPrice } from './fuelLogic'
import { useFuelPrices } from './useFuelPrices'
import './FuelCard.css'

const OTHERS_SHOWN = 4

/** Kortti: Kuopion halvin bensa E95 ja muutama seuraavaksi halvin. Päivitys vain napista. */
export default function FuelCard() {
  const { prices, status, refreshing, refresh } = useFuelPrices()
  const sorted = prices ? sortByPrice(prices.stations) : []
  const cheapest = prices ? findCheapest(prices.stations) : undefined
  const others = sorted.slice(1, 1 + OTHERS_SHOWN)

  return (
    <section className="fuel-card" aria-label="Bensa E95 Kuopiossa">
      <header className="fuel-header">
        <h2>Bensa E95 · Kuopio</h2>
        <button type="button" onClick={() => void refresh()} disabled={refreshing}>
          {refreshing ? 'Päivitetään…' : 'Päivitä'}
        </button>
      </header>

      {status === 'loading' && !prices && <p className="fuel-note">Ladataan hintoja…</p>}
      {status === 'error' && <p className="fuel-error" role="alert">Päivitys epäonnistui{prices ? ', näytetään edelliset hinnat' : ''}.</p>}

      {prices && !cheapest && <p className="fuel-note">Hintoja ei ole saatavilla.</p>}

      {cheapest && (
        <>
          <div className="fuel-cheapest">
            <span className="fuel-label">Halvin</span>
            <strong className="fuel-price">{formatPrice(cheapest.priceE95)} €/l</strong>
            <span className="fuel-name">{cheapest.name}</span>
            {cheapest.address && <span className="fuel-address">{cheapest.address}</span>}
          </div>
          {others.length > 0 && (
            <ul className="fuel-others">
              {others.map((s) => (
                <li key={`${s.name}-${s.address}`}>
                  <span className="fuel-other-name">{s.name}</span>
                  <span className="fuel-other-price">{formatPrice(s.priceE95)}</span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {prices && (
        <footer className="fuel-footer">
          {prices.sample && <span className="fuel-sample">Esimerkkidata – päivitä public/fuel-prices.json</span>}
          <span>Päivitetty {formatUpdated(prices.updatedAt)}</span>
        </footer>
      )}
    </section>
  )
}

function formatUpdated(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '–'
  const day = new Intl.DateTimeFormat('fi-FI', { timeZone: 'Europe/Helsinki', day: 'numeric', month: 'numeric' }).format(date)
  return `${day} klo ${formatTimeInHelsinki(date)}`
}
