import React, { Children } from 'react'

import Header from './Header'

function App({children}) {
  return (
    <>
    <Header />
    <div>
      {children}
    </div>
    {/* <Footer /> */}
    </>
  )
}

export default App