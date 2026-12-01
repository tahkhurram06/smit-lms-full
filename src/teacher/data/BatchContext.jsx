import { createContext, useContext, useState } from 'react'
import { batches } from './mockData'

const BatchContext = createContext(null)

export function BatchProvider({ children }) {
  const [batchId, setBatchId] = useState(batches[0].id)
  const batch = batches.find((b) => b.id === batchId) || batches[0]
  return (
    <BatchContext.Provider value={{ batch, batchId, setBatchId }}>
      {children}
    </BatchContext.Provider>
  )
}

export function useBatch() {
  return useContext(BatchContext)
}
