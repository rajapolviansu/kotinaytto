import { describe, expect, it } from 'vitest'
import { findCheapest, formatPrice, sortByPrice } from './fuelLogic'
import type { FuelStation } from './types'

const station = (name: string, priceE95: number): FuelStation => ({ name, address: '', priceE95 })

describe('formatPrice', () => {
  it('muotoilee eurot pilkulla ja kolmella desimaalilla', () => {
    expect(formatPrice(1859)).toBe('1,859')
    expect(formatPrice(1900)).toBe('1,900')
  })
})

describe('sortByPrice', () => {
  it('järjestää halvimmasta kalleimpaan ja tasatilanteessa nimen mukaan', () => {
    const sorted = sortByPrice([station('B', 1900), station('C', 1850), station('A', 1900)])
    expect(sorted.map((s) => s.name)).toEqual(['C', 'A', 'B'])
  })

  it('ohittaa virheelliset hinnat eikä muuta alkuperäistä taulukkoa', () => {
    const input = [station('A', 0), station('B', Number.NaN), station('C', 1800)]
    expect(sortByPrice(input).map((s) => s.name)).toEqual(['C'])
    expect(input).toHaveLength(3)
  })
})

describe('findCheapest', () => {
  it('palauttaa halvimman aaseman', () => {
    expect(findCheapest([station('A', 1900), station('B', 1850)])?.name).toBe('B')
  })

  it('palauttaa undefined, kun asemia ei ole', () => {
    expect(findCheapest([])).toBeUndefined()
  })
})
