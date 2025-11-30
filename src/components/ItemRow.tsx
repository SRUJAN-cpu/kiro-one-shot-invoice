interface ItemRowProps {
  item: {
    description: string
    quantity: number
    rate: number
  }
  index: number
  onChange: (index: number, field: string, value: string | number) => void
  onRemove: (index: number) => void
}

function ItemRow({ item, index, onChange, onRemove }: ItemRowProps) {
  const total = item.quantity * item.rate

  return (
    <div className="grid grid-cols-12 gap-2 sm:gap-4 items-start mb-3">
      <div className="col-span-12 sm:col-span-5">
        <label htmlFor={`desc-${index}`} className="sr-only">
          Item description
        </label>
        <input
          id={`desc-${index}`}
          type="text"
          placeholder="Item description"
          value={item.description}
          onChange={(e) => onChange(index, 'description', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="col-span-4 sm:col-span-2">
        <label htmlFor={`qty-${index}`} className="sr-only">
          Quantity
        </label>
        <input
          id={`qty-${index}`}
          type="number"
          placeholder="Qty"
          min="0"
          value={item.quantity || ''}
          onChange={(e) => onChange(index, 'quantity', parseFloat(e.target.value) || 0)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="col-span-4 sm:col-span-2">
        <label htmlFor={`rate-${index}`} className="sr-only">
          Rate
        </label>
        <input
          id={`rate-${index}`}
          type="number"
          placeholder="Rate"
          min="0"
          step="0.01"
          value={item.rate || ''}
          onChange={(e) => onChange(index, 'rate', parseFloat(e.target.value) || 0)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="col-span-3 sm:col-span-2 flex items-center justify-end">
        <span className="text-sm font-medium text-gray-700">
          {total.toFixed(2)}
        </span>
      </div>
      <div className="col-span-1 flex items-center justify-center">
        <button
          type="button"
          onClick={() => onRemove(index)}
          aria-label="Remove item"
          className="text-red-600 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 rounded p-1"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default ItemRow
