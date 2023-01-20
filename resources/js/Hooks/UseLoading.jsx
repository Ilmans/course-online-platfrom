import React, { useEffect, useState } from 'react'

function useLoading({data = []}) {
  
  const [loading,setLoading] = useState(true);


  useEffect(() => {
    if(data.length > 0) {
      setLoading(false)
    } else {
      setTimeout(() => {
        setLoading(false)
      }
      , 1000)
    }

  }, [data])
  

  return loading
}

export default useLoading