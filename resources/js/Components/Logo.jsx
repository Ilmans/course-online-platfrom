import { Link, usePage } from '@inertiajs/react';
import React from 'react'

function Logo({classname = ""}) {
    const { config } = usePage().props;
  return (
      <div className={`logo logo-icon ${classname}`}>
          <Link href={route("home")}>
              <img
                    
                  src={`/images/logo/${config.site_logo}`}
                  alt="Education Logo Images"
              />
          </Link>
      </div>
  );
}

export default Logo