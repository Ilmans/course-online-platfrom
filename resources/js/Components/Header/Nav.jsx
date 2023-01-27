import { Link } from '@inertiajs/react';
import React from 'react'
import { __ } from '../../Libs/Lang';
function Nav() {

  return (
      <div className="rbt-main-navigation d-none d-xl-block">
          <nav className="mainmenu-nav">
              <ul className="mainmenu">
                 
                  <li className="with-megamenu  position-static">
                      <Link href="#">
                          {__('Instructor')} 
                      </Link>
                  </li>

                  <li className="has-dropdown has-menu-child-item">
                      <a href="#">
                          Dashboard
                          <i className="feather-chevron-down" />
                      </a>
                      <ul className="submenu">
                          <li className="has-dropdown">
                              <a href="#">Instructor Dashboard</a>
                          </li>
                          <li className="has-dropdown">
                              <a href="#">Student Dashboard</a>
                          </li>
                      </ul>
                  </li>
              </ul>
          </nav>
      </div>
  );
}

export default Nav