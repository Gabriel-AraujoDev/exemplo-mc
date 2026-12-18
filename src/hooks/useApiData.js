import { useEffect, useState } from 'react'

export function useApiData(load) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    load({ signal: controller.signal }).then(setData).catch((err) => {
      if (err.name !== 'AbortError') setError(err.message || 'Could not load data')
    }).finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [load])
  return { data, loading, error }
}
