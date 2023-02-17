import { Link } from '@inertiajs/react';
import React, { useEffect, useRef, useState } from 'react'
function MobileCategory({categories,show,setShow}) {
 
  const [activeCategory, setActiveCategory] = useState(0);

  const [selectedCategory,setSelectedCategory] = useState(null);
  
  return (
      <>
          {/* Start Side Vav */}
          <div 
              className={`rbt-offcanvas-side-menu popup-mobile-menu ${
                  show ? "active" : ""
              } rbt-category-sidemenu  `}
          >
              <div className="inner-wrapper">
                  <div className="inner-top">
                      <div className="inner-title">
                          <h4 className="title">Kategori Kursus</h4>
                      </div>
                      <div
                          onClick={() => {
                              setShow(false);
                          }}
                          className="rbt-btn-close"
                      >
                          <button className="rbt-close-offcanvas rbt-round-btn">
                              <i className="feather-x" />
                          </button>
                      </div>
                  </div>
                  <nav className="side-nav w-100">
                      <ul className="rbt-vertical-nav-list-wrapper vertical-nav-menu">
                          {categories.map((category, index) => (
                              <li key={index} className="vertical-nav-item">
                                  <a
                                      onClick={() => {
                                          setActiveCategory((prev) => {
                                              return prev === category.id
                                                  ? 0
                                                  : category.id;
                                          });
                                          setSelectedCategory((prev) => {
                                            return prev !== category ? category : null
                                          })
                                      }}
                                      className={`${
                                          activeCategory === category.id
                                              ? "active"
                                              : ""
                                      }`}
                                      href="#"
                                  >
                                      {category.name}
                                  </a>
                                  <div
                                      className={`list     ${
                                          activeCategory === category.id
                                              ? "show"
                                              : ""
                                      } `}
                                  >
                                      <div className="vartical-nav-content-menu ">
                                          <ul className="rbt-vertical-nav-list-wrapper   ">
                                              {category.children.map(
                                                  (child, index) => (
                                                      <li key={index}>
                                                          <a href={
                                                                    route(
                                                                        "courses.topic",
                                                                        selectedCategory != null ? category.slug : ''
                                                                    ) +
                                                                    `?&subcategorie=${child.id}`
                                                                }>
                                                              {child.name}
                                                          </a>
                                                      </li>
                                                  )
                                              )}
                                          </ul>
                                      </div>
                                  </div>
                              </li>
                          ))}
                      </ul>
                      <div className="read-more-btn">
                          <div className="rbt-btn-wrapper mt--20">
                              <a
                                  className="rbt-btn btn-border-gradient radius-round btn-sm hover-transform-none w-100 justify-content-center text-center"
                                  href={route("courses.search")}
                              >
                                  <span>Jelajahi Semua Kursus</span>
                              </a>
                          </div>
                      </div>
                  </nav>
                  <div className="rbt-offcanvas-footer"></div>
              </div>
          </div>
          {/* End Side Vav */}
      </>
  );
}

export default MobileCategory