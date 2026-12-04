import { useEffect, useState } from 'react'

type City = {
  id: string
  name: string
}

export function useCities(): { cities: string[]; isLoading: boolean } {
  const [cities, setCities] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetch('/db/cities.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load cities: ${res.status}`)
        }
        return res.json()
      })
      .then((data: City[]) => {
        setCities(data.map((city) => city.name))
        setIsLoading(false)
      })
      .catch((err) => {
        console.error('useCities:', err)
        setIsLoading(false)
      })
  }, [])

  return { cities, isLoading }
}

