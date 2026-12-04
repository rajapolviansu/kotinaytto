/** Yhden aseman bensa E95 -hinta. Hinta on senttiä litralta kokonaislukuna välttämään liukulukuvirheet. */
export interface FuelStation {
  name: string
  address: string
  /** Bensa E95 (95E10), snt/l esim. 1859 = 185,9 snt/l; alla muunnos euroiksi */
  priceE95: number
}

export interface FuelPrices {
  /** Hintojen päivityshetki (ISO 8601), käsin syötettäessä viimeisin tarkistuspäivä. */
  updatedAt: string
  /** true = esimerkkidata, ei oikeita hintoja. */
  sample?: boolean
  stations: FuelStation[]
}
