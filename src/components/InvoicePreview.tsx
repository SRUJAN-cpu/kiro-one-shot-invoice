import { DEFAULT_CURRENCY } from '../config'

interface InvoiceItem {
  description: string
  quantity: number
  rate: number
}

interface InvoiceData {
  businessName: string
  clientName: string
  invoiceNumber: string
  date: string
  items: InvoiceItem[]
}

interface InvoicePreviewProps {
  data: InvoiceData
  onClose: () => void
}

function InvoicePreview({ data, onClose }: InvoicePreviewProps) {
  const calculateTotal = () => {
    return data.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="print:hidden sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Invoice Preview</h2>
          <div className="flex gap-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Print
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-700 font-medium rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              Close
            </button>
          </div>
        </div>

        <div className="p-8 sm:p-12 print:p-12">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">INVOICE</h1>
            <div className="h-1 w-20 bg-blue-600"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">From</h3>
              <p className="text-lg font-semibold text-gray-900">
                {data.businessName || 'Your Business Name'}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600 uppercase mb-2">Bill To</h3>
              <p className="text-lg font-semibold text-gray-900">
                {data.clientName || 'Client Name'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 bg-gray-50 p-4 rounded-lg">
            <div>
              <span className="text-sm font-medium text-gray-600">Invoice Number:</span>
              <p className="text-base font-semibold text-gray-900">{data.invoiceNumber}</p>
            </div>
            <div>
              <span className="text-sm font-medium text-gray-600">Date:</span>
              <p className="text-base font-semibold text-gray-900">
                {new Date(data.date).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700 uppercase">
                    Description
                  </th>
                  <th className="text-center py-3 px-2 text-sm font-semibold text-gray-700 uppercase">
                    Qty
                  </th>
                  <th className="text-right py-3 px-2 text-sm font-semibold text-gray-700 uppercase">
                    Rate
                  </th>
                  <th className="text-right py-3 px-2 text-sm font-semibold text-gray-700 uppercase">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((item, index) => (
                  <tr key={index} className="border-b border-gray-200">
                    <td className="py-3 px-2 text-gray-900">{item.description || '-'}</td>
                    <td className="py-3 px-2 text-center text-gray-900">{item.quantity}</td>
                    <td className="py-3 px-2 text-right text-gray-900">
                      {DEFAULT_CURRENCY} {item.rate.toFixed(2)}
                    </td>
                    <td className="py-3 px-2 text-right font-medium text-gray-900">
                      {DEFAULT_CURRENCY} {(item.quantity * item.rate).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end mb-8">
            <div className="w-full sm:w-64">
              <div className="bg-gray-900 text-white p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-2xl font-bold">
                    {DEFAULT_CURRENCY} {calculateTotal().toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6 text-center text-sm text-gray-600">
            <p>Thank you for your business!</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InvoicePreview
