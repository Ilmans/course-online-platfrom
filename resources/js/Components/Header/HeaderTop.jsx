import React from 'react'

function HeaderTop() {
  return (
      <>
          {/* Start Header Top  */}
          <div className="rbt-header-top rbt-header-top-1 header-space-betwween bg-not-transparent bg-color-darker top-expended-activation">
              <div className="container-fluid">
                  <div className="top-expended-wrapper">
                      <div className="top-expended-inner rbt-header-sec align-items-center ">
                          <div className="rbt-header-sec-col rbt-header-left d-none d-xl-block">
                              <div className="rbt-header-content">
                                  {/* Start Header Information List  */}
                                  <div className="header-info">
                                      <ul className="rbt-information-list">
                                          <li>
                                              <a href="#">
                                                  <i className="fab fa-instagram" />
                                                  100k{" "}
                                                  <span className="d-none d-xxl-block">
                                                      Followers
                                                  </span>
                                              </a>
                                          </li>
                                          <li>
                                              <a href="#">
                                                  <i className="fab fa-facebook-square" />
                                                  500k{" "}
                                                  <span className="d-none d-xxl-block">
                                                      Followers
                                                  </span>
                                              </a>
                                          </li>
                                          <li>
                                              <a href="#">
                                                  <i className="feather-phone" />
                                                  +1-202-555-0174
                                              </a>
                                          </li>
                                      </ul>
                                  </div>
                                  {/* End Header Information List  */}
                              </div>
                          </div>
                          <div className="rbt-header-sec-col rbt-header-center">
                              <div className="rbt-header-content justify-content-start justify-content-xl-center">
                                  <div className="header-info">
                                      <div className="rbt-header-top-news">
                                          <div className="inner">
                                              <div className="content">
                                                  <span className="rbt-badge variation-02 bg-color-primary color-white radius-round">
                                                      Hot
                                                  </span>
                                                  <span className="news-text">
                                                      <img
                                                          src="/images/icons/hand-emojji.svg"
                                                          alt="Hand Emojji Images"
                                                      />{" "}
                                                      Intro price. Get Histudy
                                                      for Big Sale -95% off.
                                                  </span>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <div className="rbt-header-sec-col rbt-header-right mt_md--10 mt_sm--10">
                              <div className="rbt-header-content justify-content-start justify-content-lg-end">
                                  <div className="header-info d-none d-xl-block">
                                      <ul className="social-share-transparent">
                                          <li>
                                              <a href="#">
                                                  <i className="fab fa-facebook-f" />
                                              </a>
                                          </li>
                                          <li>
                                              <a href="#">
                                                  <i className="fab fa-twitter" />
                                              </a>
                                          </li>
                                          <li>
                                              <a href="#">
                                                  <i className="fab fa-linkedin-in" />
                                              </a>
                                          </li>
                                          <li>
                                              <a href="#">
                                                  <i className="fab fa-instagram" />
                                              </a>
                                          </li>
                                      </ul>
                                  </div>
                                  <div className="rbt-separator d-none d-xl-block" />
                                  <div className="header-info">
                                      <ul className="rbt-dropdown-menu switcher-language">
                                          <li className="has-child-menu">
                                              <a href="#">
                                                  <img
                                                      className="left-image"
                                                      src="/images/icons/en-us.png"
                                                      alt="Language Images"
                                                  />
                                                  <span className="menu-item">
                                                      English
                                                  </span>
                                                  <i className="right-icon feather-chevron-down" />
                                              </a>
                                              <ul className="sub-menu">
                                                  <li>
                                                      <a href="#">
                                                          <img
                                                              className="left-image"
                                                              src="/images/icons/id.png"
                                                              alt="Language Images"
                                                          />
                                                          <span className="menu-item">
                                                              Indonesia
                                                          </span>
                                                      </a>
                                                  </li>
                                                  <li>
                                                      <a href="#">
                                                          <img
                                                              className="left-image"
                                                              src="/images/icons/de.png"
                                                              alt="Language Images"
                                                          />
                                                          <span className="menu-item">
                                                              Deutsch
                                                          </span>
                                                      </a>
                                                  </li>
                                              </ul>
                                          </li>
                                      </ul> 
                                  </div>
                                  <div className="header-info">
                                      <ul className="rbt-dropdown-menu currency-menu">
                                          <li className="has-child-menu">
                                              <a href="#">
                                                  <span className="menu-item">
                                                      USD
                                                  </span>
                                                  <i className="right-icon feather-chevron-down" />
                                              </a>
                                              <ul className="sub-menu hover-reverse">
                                                  <li>
                                                      <a href="#">
                                                          <span className="menu-item">
                                                              EUR
                                                          </span>
                                                      </a>
                                                  </li>
                                                  <li>
                                                      <a href="#">
                                                          <span className="menu-item">
                                                              GBP
                                                          </span>
                                                      </a>
                                                  </li>
                                              </ul>
                                          </li>
                                      </ul>
                                  </div>
                              </div>
                          </div>
                      </div>
                      <div className="header-info">
                          <div className="top-bar-expended d-block d-lg-none">
                              <button className="topbar-expend-button rbt-round-btn">
                                  <i className="feather-plus" />
                              </button>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
          {/* End Header Top  */}
      </>
  );
}

export default HeaderTop