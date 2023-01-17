import { Link } from '@inertiajs/inertia-react';
import React from 'react'

function Logo() {
  return (
      <div className="logo">
          <Link href="index.html">
              <img
                  src="/images/logo/MC2.png"
                  alt="Education Logo Images"
              />
          </Link>
      </div>
  );
}

export default Logo