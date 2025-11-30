import { useState, useCallback, useMemo } from 'react'
import { InvoiceData, InvoiceItem, ValidationError } from '../types'
import { generateInvoiceNumber } from '../utils/format'

export function useInvoice() {
  const [businessName, setBusinessName] = useState('')
  const [clientName, setClientName] = useState('')
  const [invoiceNumber, setInvoiceNumber] = useState(generateInvoiceNumber())
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: crypto.randomUUID(), description: '', quantity: 1, rate: 0 }
  ])

  const addItem = useCallback(() => {
    setItems(prev => [
      ...prev,
      { id: crypto.randomUUID(), description: '', quantity: 1, rate: 0 }
    ])
  }, [])

  const removeItem = useCallback((id: string) => {
    setItems(prev => {
      if (prev.length <= 1) return prev
      return prev.filter(item => item.id !== id)
    })
  }, [])

  const updateItem = useCallback((id: string, field: keyof InvoiceItem, value: string | number) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }, [])

  const calculateTotal = useCallback(() => {
    return items.reduce((sum, item) => sum + (item.quantity * item.rate), 0)
  }, [items])

  const validate = useCallback((): ValidationError[] => {
    const errors: ValidationError[] = []

    if (!businessName.trim()) {
      errors.push({ field: 'businessName', message: 'Business name is required' })
    }

    if (!clientName.trim()) {
      errors.push({ field: 'clientName', message: 'Client name is required' })
    }

    if (!invoiceNumber.trim()) {
      errors.push({ field: 'invoiceNumber', message: 'Invoice number is required' })
    }

    items.forEach((item, index) => {
      if (!item.description.trim()) {
        errors.push({ 
          field: `item-${index}-description`, 
          message: `Item ${index + 1}: Description is required` 
        })
      }

      if (item.quantity < 1) {
        errors.push({ 
          field: `item-${index}-quantity`, 
          message: `Item ${index + 1}: Quantity must be at least 1` 
        })
      }

      if (item.rate < 0) {
        errors.push({ 
          field: `item-${index}-rate`, 
          message: `Item ${index + 1}: Rate cannot be negative` 
        })
      }
    })

    return errors
  }, [businessName, clientName, invoiceNumber, items])

  const invoiceData: InvoiceData = useMemo(() => ({
    businessName,
    clientName,
    invoiceNumber,
    date,
    items
  }), [businessName, clientName, invoiceNumber, date, items])

  const isValid = useMemo(() => validate().length === 0, [validate])

  return {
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
    invoiceData,
    isValid
  }
}
