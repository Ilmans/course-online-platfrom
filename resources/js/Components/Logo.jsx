import { Link, usePage } from '@inertiajs/react';
import React from 'react'

function Logo() {
    const { config } = usePage().props;
  return (
      <div className="logo">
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