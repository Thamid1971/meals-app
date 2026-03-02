import { useEffect, useState } from "react"
import axios from "axios"

const useFetch = (url) => {
  const [data, setData] = useState(null)
  const [err, setErr] = useState(null)

  useEffect(() => {
    if (!url) {
      setData(null)
      setErr(null)
      return
    }

    const fetchData = async () => {
      try {
        const res = await axios.get(url)
        setData(res.data.meals)
      } catch (error) {
        setErr(error)
      }
    }

    fetchData()
  }, [url])

  return { data, err }
}

export default useFetch