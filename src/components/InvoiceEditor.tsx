import { useState, useRef, useEffect } from 'react'
import ItemRow from './ItemRow'
import { InvoiceData, InvoiceItem } from '../types'
import { formatCurrency } from '../utils/format'

interface InvoiceEditorProps {
  businessName: string
  setBusinessName: (value: string) => void
  clientName: string
  setClientName: (value: string) => void
  invoiceNumber: string
  setInvoiceNumber: (value: string) => void
  date: string
  setDate: (value: string) => void
  items: InvoiceItem[]
  addItem: () => void
  removeItem: (id: string) => void
  updateItem: (id: string, field: keyof InvoiceItem, value: string | number) => void
  calculateTotal: () => number
  validate: () => { field: string; message: string }[]
  isValid: boolean
  onPreview: (data: InvoiceData) => void
  onDownload: (data: InvoiceData) => void
  invoiceData: InvoiceData
}

function InvoiceEditor({
  businessName,
  setBusinessName,
  clientName,
  setClientName,
  invoiceNumber,
  setInvoiceNumber,
  date,
  setDate,
  items,
  addItem,
  removeItem,
  updateItem,
  calculateTotal,
  validate,
  isValid,
  onPreview,
  onDownload,
  invoiceData
}: InvoiceEditorProps) {
  const [errors, setErrors] = useState<{ field: string; message: string }[]>([])
  const businessNameRef = useRef<HTMLInputElement>(null)
  const itemsLengthRef = useRef(items.length)

  useEffect(() => {
    if (items.length > itemsLengthRef.current) {
      const lastItemId = items[items.length - 1].id
      const lastItemInput = document.getElementById(`desc-${lastItemId}`)
      if (lastItemInput) {
        (lastItemInput as HTMLInputElement).focus()
      }
    }
    itemsLengthRef.current = items.length
  }, [items])

  useEffect(() => {
    businessNameRef.current?.focus()
  }, [])

  const handlePreview = () => {
    const validationErrors = validate()
    setErrors(validationErrors)
    if (validationErrors.length === 0) {
      onPreview(invoiceData)
    }
  }

  const handleDownload = () => {
    const validationErrors = validate()
    setErrors(validationErrors)
    if (validationErrors.length === 0) {
      onDownload(invoiceData)
    }
  }

  const getFieldError = (field: string) => {
    return errors.find(e => e.field === field)?.message
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 lg:p-8">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">
        Invoice Details
      </h2>

      <div className="space-y-4 mb-6">
        <div>
          <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-1">
            Your Business Name <span className="text-red-500">*</span>
          </label>
          <input
            ref={businessNameRef}
            id="businessName"
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
              getFieldError('businessName') 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="Enter your business name"
            aria-invalid={!!getFieldError('businessName')}
            aria-describedby={getFieldError('businessName') ? 'businessName-error' : undefined}
          />
          {getFieldError('businessName') && (
            <p id="businessName-error" className="mt-1 text-sm text-red-600">
              {getFieldError('businessName')}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="clientName" className="block text-sm font-medium text-gray-700 mb-1">
            Client Name <span className="text-red-500">*</span>
          </label>
          <input
            id="clientName"
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
              getFieldError('clientName') 
                ? 'border-red-500 focus:ring-red-500' 
                : 'border-gray-300 focus:ring-blue-500'
            }`}
            placeholder="Enter client name"
            aria-invalid={!!getFieldError('clientName')}
            aria-describedby={getFieldError('clientName') ? 'clientName-error' : undefined}
          />
          {getFieldError('clientName') && (
            <p id="clientName-error" className="mt-1 text-sm text-red-600">
              {getFieldError('clientName')}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="invoiceNumber" className="block text-sm font-medium text-gray-700 mb-1">
              Invoice Number
            </label>
            <input
              id="invoiceNumber"
              type="text"
              value={invoiceNumber}
              onChange={(e) => setInvoiceNumber(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Items</h3>
        <div className="hidden sm:grid grid-cols-12 gap-4 mb-2 text-sm font-medium text-gray-700">
          <div className="col-span-5">Description</div>
          <div className="col-span-2">Quantity</div>
          <div className="col-span-2">Rate</div>
          <div className="col-span-2 text-right">Total</div>
          <div className="col-span-1"></div>
        </div>

        {items.map((item, index) => (
          <ItemRow
            key={item.id}
            item={item}
            index={index}
            onChange={(id, field, value) => updateItem(id, field, value)}
            onRemove={(id) => removeItem(id)}
            canRemove={items.length > 1}
            error={getFieldError(`item-${index}-description`) || 
                   getFieldError(`item-${index}-quantity`) || 
                   getFieldError(`item-${index}-rate`)}
          />
        ))}

        <button
          type="button"
          onClick={addItem}
          className="mt-3 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          + Add Item
        </button>
      </div>

      <div className="border-t border-gray-200 pt-4 mb-6">
        <div className="flex justify-between items-center">
          <span id="total-label" className="text-lg font-semibold text-gray-900">Total:</span>
          <span 
            className="text-2xl font-bold text-gray-900"
            aria-live="polite"
            aria-atomic="true"
            aria-labelledby="total-label"
          >
            {formatCurrency(calculateTotal())}
          </span>
        </div>
      </div>

      {errors.length > 0 && (
        <div 
          role="alert" 
          aria-live="assertive"
          className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md"
        >
          <p className="text-sm font-medium text-red-800 mb-2">Please fix the following errors:</p>
          <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
            {errors.map((error, idx) => (
              <li key={idx}>{error.message}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={handlePreview}
          className="flex-1 px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Preview & Print
        </button>
        <button
          type="button"
          onClick={handleDownload}
          className="flex-1 px-6 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Download PDF
        </button>
      </div>
    </div>
  )
}

export default InvoiceEditor
