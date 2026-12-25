import { useState, useEffect, useCallback } from 'react'



export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)                                            

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetch(url, { signal: controller.signal })
      .then((response) => {

        if (!response.ok) throw new Error(`Сервер вернул ошибку ${response.status}`)
        return response.json()
      })
      .then((json) => {
        if (controller.signal.aborted) return
        setData(json)
        setLoading(false)
      })
      .catch((err) => {
        if (controller.signal.aborted || err?.name === 'AbortError') return
        setError(err?.message?.startsWith('Сервер') ? err.message : 'Не удалось загрузить данные. Проверьте соединение.')
        setLoading(false)
      })


    return () => controller.abort()
  }, [url, reloadKey])


  const refetch = useCallback(() => setReloadKey((key) => key + 1), [])

  return { data, loading, error, refetch }
}
