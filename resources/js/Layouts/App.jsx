import React, { Children } from 'react'
import "../../scss/style.scss";
import Header from './Header'
import Footer from './Footer'
function App({ footer = true, children }) {
    return (
        <>
            <Header />

            {children}
            <div className="rbt-separator-mid">
                <div className="container">
                    <hr className="rbt-separator m-0" />
                </div>
            </div>

            {footer && <Footer />}

            {/* <Footer /> */}
        </>
    );
}

export default App