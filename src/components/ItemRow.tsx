import { InvoiceItem } from '../types'
import { formatCurrency } from '../utils/format'

interface ItemRowProps {
  item: InvoiceItem
  index: number
  onChange: (id: string, field: keyof InvoiceItem, value: string | number) => void
  onRemove: (id: string) => void
  error?: string
}

function ItemRow({ item, index, onChange, onRemove, error }: ItemRowProps) {
  const total = item.quantity * item.rate

  return (
    <div className="mb-3">
      <div className="grid grid-cols-12 gap-2 sm:gap-4 items-start">
        <div className="col-span-12 sm:col-span-5">
          <label htmlFor={`desc-${item.id}`} className="sr-only">
            Item description
          </label>
          <input
            id={`desc-${item.id}`}
            type="text"
            placeholder="Item description *"
            value={item.description}
            onChange={(e) => onChange(item.id, 'description', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="col-span-4 sm:col-span-2">
          <label htmlFor={`qty-${item.id}`} className="sr-only">
            Quantity (minimum 1)
          </label>
          <input
            id={`qty-${item.id}`}
            type="number"
            placeholder="Qty"
            min="1"
            value={item.quantity || ''}
            onChange={(e) => onChange(item.id, 'quantity', parseFloat(e.target.value) || 1)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="col-span-4 sm:col-span-2">
          <label htmlFor={`rate-${item.id}`} className="sr-only">
            Rate (minimum 0)
          </label>
          <input
            id={`rate-${item.id}`}
            type="number"
            placeholder="Rate"
            min="0"
            step="0.01"
            value={item.rate || ''}
            onChange={(e) => onChange(item.id, 'rate', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="col-span-3 sm:col-span-2 flex items-center justify-end">
          <span className="text-sm font-medium text-gray-700">
            {formatCurrency(total)}
          </span>
        </div>
        <div className="col-span-1 flex items-center justify-center">
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            aria-label="Remove item"
            className="text-red-600 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 rounded p-1"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

export default ItemRow
