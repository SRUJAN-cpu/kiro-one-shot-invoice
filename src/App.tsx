import { useState } from 'react'
import Header from './components/Header'
import InvoiceEditor from './components/InvoiceEditor'
import InvoicePreview from './components/InvoicePreview'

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

function App() {
  const [previewData, setPreviewData] = useState<InvoiceData | null>(null)

  const handlePreview = (data: InvoiceData) => {
    setPreviewData(data)
  }

  const handleDownload = (data: InvoiceData) => {
    alert('PDF download functionality will be implemented with a library like jsPDF or react-pdf')
    console.log('Invoice data for PDF:', data)
  }

  const handleClosePreview = () => {
    setPreviewData(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <InvoiceEditor onPreview={handlePreview} onDownload={handleDownload} />
      </main>

      {previewData && (
        <InvoicePreview data={previewData} onClose={handleClosePreview} />
      )}
    </div>
  )
}

export default App
