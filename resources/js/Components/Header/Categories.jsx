import { Link, usePage } from '@inertiajs/react';
import React, { useState } from 'react'

function Categories() {
    const { categoriesHeader ,subcategoriesHeader} = usePage().props;
    const [activeTab, setActiveTab] =useState(0);
   
  return (
      <>
          <div className="category-dropdown-menu d-none d-xl-block">
              <div className="category-menu-item">
                  <div className="rbt-vertical-nav">
                      <ul className="rbt-vertical-nav-list-wrapper vertical-nav-menu">
                        {categoriesHeader.map((category,i) => (
                          <li key={category.id} className={`vertical-nav-item ${activeTab == category.id ? 'active' : ''}` }>
                              <a
                                onClick={() => setActiveTab(category.id)}
                              href="#">{category.name}</a>
                          </li>
                        ))}
                         
                      </ul>
                  </div>
                  <div className="rbt-vertical-nav-content">
                      {/* Start One Item  */}
                      <div
                          className="rbt-vertical-inner tab-content"
                          id="tab1"
                          style={{ display: "block" }}
                      >
                          <div className="">
                              <div className="row ">
                                  <div className="">
                                      <div className="vartical-nav-content-menu  ">
                                          <h3 className="rbt-short-title">
                                             {categoriesHeader[activeTab].name ?? ''}
                                          </h3>
                                          <ul className="rbt-vertical-nav-list-wrapper  list-category   ">
                                            {subcategoriesHeader.filter(subcategory => subcategory.parent_id == activeTab).map((subcategory,i) => (
                                              <li key={i} className="vertical-nav-item ">
                                                  <Link href={route('courses.search')+ `?category=${activeTab}&subcategorie=${subcategory.id}`}>{subcategory.name}</Link></li>
                                                 
                                            ))}
                                           
                                          </ul>
                                      </div>
                                  </div>
                                
                              </div>
                          </div>
                      </div>
                      {/* End One Item  */}
                      {/* Start One Item  */}
                    
                  
                  </div>
              </div>
          </div>
      </>
  );
}

export default Categories