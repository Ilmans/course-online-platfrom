import { Link } from '@inertiajs/react';
import React from 'react'

function Logo() {
    
  return (
      <div className="logo">
          <Link href={route('home')}>
              <img
                  src="/images/logo/MC2.png"
                  alt="Education Logo Images"
              />
          </Link>
      </div>
  );
}

export default Logo