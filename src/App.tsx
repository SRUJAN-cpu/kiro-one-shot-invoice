import { useState } from 'react'
import Header from './components/Header'
import InvoiceEditor from './components/InvoiceEditor'
import InvoicePreview from './components/InvoicePreview'
import { useInvoice } from './hooks/useInvoice'
import { InvoiceData } from './types'
import { exportToPDF } from './lib/pdfExport'

function App() {
  const [previewData, setPreviewData] = useState<InvoiceData | null>(null)
  const invoice = useInvoice()

  const handlePreview = (data: InvoiceData) => {
    setPreviewData(data)
  }

  const handleDownload = async (data: InvoiceData) => {
    await exportToPDF(data)
  }

  const handleClosePreview = () => {
    setPreviewData(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <InvoiceEditor 
          {...invoice}
          onPreview={handlePreview} 
          onDownload={handleDownload}
        />
      </main>

      {previewData && (
        <InvoicePreview data={previewData} onClose={handleClosePreview} />
      )}
    </div>
  )
}

export default App
