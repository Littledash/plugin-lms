import { pricesField } from '../src/fields/pricesField.js'

const currenciesConfig = {
  supportedCurrencies: [{ code: 'aud', decimals: 2, label: 'Australian Dollar', symbol: '$' }],
}

describe('prices field', () => {
  // Payload 3.94 derives labels only for arrays with a label, and the admin's custom RowLabel reads
  // labels.singular, so the edit view crashes without them.
  it('sets labels for its custom row label', () => {
    expect(pricesField({ currenciesConfig }).labels).toStrictEqual({ plural: 'Prices', singular: 'Price' })
  })

  it('keeps labels passed in overrides', () => {
    const labels = { plural: 'Fees', singular: 'Fee' }
    expect(pricesField({ currenciesConfig, overrides: { labels } }).labels).toStrictEqual(labels)
  })
})
