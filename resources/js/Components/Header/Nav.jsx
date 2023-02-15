import { Link } from '@inertiajs/react';
import React from 'react'
import { __ } from '../../Libs/Lang';
function Nav() {

  return (
      <nav className="mainmenu-nav">
          <ul className="mainmenu">
              <li className="with-megamenu  position-static">
                  <a target="__blank" href={route("instructor.courses")}>
                      {__("Instructor")}
                  </a>
              </li>
              <li className="with-megamenu  position-static">
                  <Link href={route("student.courses")}>
                      {__("Pembelajaran Anda")}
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
  );
}

export default Nav