import React, { Children } from 'react'

import Header from './Header'
import Footer from './Footer'
function App({children}) {
  return (
      <>
          <Header />

          {children}
          <Footer />

          {/* <Footer /> */}
        
      </>
  );
}

export default App