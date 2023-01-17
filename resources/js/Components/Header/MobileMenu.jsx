import React, { useRef } from 'react'
import Logo from '../Logo';

function MobileMenu({showMobileMenu, setShowMobileMenu}) {

  // ref for popup menu
  const popupMenuRef = useRef(null);

  

  return (
      <div
      ref={popupMenuRef}
      className={`popup-mobile-menu  ${showMobileMenu  ? 'active' : ''}`}>
          <div className="inner-wrapper ">
              <div className="inner-top">
                  <div className="content">
                    <Logo />
                      <div className="rbt-btn-close">
                          <button 
                          onClick={() => setShowMobileMenu(false)}
                          className="close-button rbt-round-btn">
                              <i className="feather-x" />
                          </button>
                      </div>
                  </div>
                  <p className="description">
                      Histudy is a education website template. You can customize
                      all.
                  </p>
                  <ul className="navbar-top-left rbt-information-list justify-content-start">
                      <li>
                          <a href="mailto:hello@example.com">
                              <i className="feather-mail" />
                              example@gmail.com
                          </a>
                      </li>
                      <li>
                          <a href="#">
                              <i className="feather-phone" />
                              (302) 555-0107
                          </a>
                      </li>
                  </ul>
              </div>
              <nav className="mainmenu-nav">
                  <ul className="mainmenu">
                      <li className="with-megamenu has-menu-child-item position-static">
                          <a href="#">
                              Home <i className="feather-chevron-down" />
                          </a>
                         
                      </li>
                    
                    
                    
                  </ul>
              </nav>
              <div className="mobile-menu-bottom">
                  <div className="rbt-btn-wrapper mb--20">
                      <a
                          className="rbt-btn btn-border-gradient radius-round btn-sm hover-transform-none w-100 justify-content-center text-center"
                          href="#"
                      >
                          <span>Enroll Now</span>
                      </a>
                  </div>
                  <div className="social-share-wrapper">
                      <span className="rbt-short-title d-block">
                          Find With Us
                      </span>
                      <ul className="social-icon social-default transparent-with-border justify-content-start mt--20">
                          <li>
                              <a href="https://www.facebook.com/">
                                  <i className="feather-facebook" />
                              </a>
                          </li>
                          <li>
                              <a href="https://www.twitter.com">
                                  <i className="feather-twitter" />
                              </a>
                          </li>
                          <li>
                              <a href="https://www.instagram.com/">
                                  <i className="feather-instagram" />
                              </a>
                          </li>
                          <li>
                              <a href="https://www.linkdin.com/">
                                  <i className="feather-linkedin" />
                              </a>
                          </li>
                      </ul>
                  </div>
              </div>
          </div>
      </div>
  );
}

export default MobileMenu