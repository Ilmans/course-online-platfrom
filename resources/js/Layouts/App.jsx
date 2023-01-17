import React, { Children } from 'react'
import Footer from './Footer'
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