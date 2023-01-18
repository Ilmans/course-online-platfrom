import React, { useState } from 'react'

function useLoading() {
  
  const [loading,setLoading] = useState(true);


     setTimeout(() => {
      setLoading(false)
    }, 500);
  

  return loading
}

export default useLoading